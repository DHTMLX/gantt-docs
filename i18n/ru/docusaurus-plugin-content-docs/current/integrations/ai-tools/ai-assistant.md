---
title: "Интеграция помощника на базе ИИ с использованием вызовов инструментов"
sidebar_label: "Помощник ИИ"
description: "Как интегрировать помощника на базе ИИ с DHTMLX Gantt с использованием серверных вызовов инструментов и выполнения команд на клиенте"
---

# Интеграция помощника на базе ИИ с использованием вызовов инструментов

Это руководство показывает, как подключить чат-помощника к приложению DHTMLX Gantt с использованием вызовов инструментов.

- Бэкенд: обрабатывает вызовы модели, сохраняет состояние беседы и определяет, какие действия можно выполнить.
- Фронтенд: выполняет утверждённые команды и обновляет диаграмму Ганта в браузере.

Полный пример доступен здесь: [Gantt Maker AI Demo](https://github.com/DHTMLX/gantt-maker-ai-demo).

Полный список поддерживаемых возможностей см. в разделе «Features» в демо.

Следующие разделы посвящены минимальному паттерну интеграции.

## Требования {#prerequisites}

- Node.js 20+
- API-ключ OpenAI или любого провайдера, который предоставляет совместимую конечную точку Chat Completions с поддержкой вызова инструментов (направьте на неё `OPENAI_BASE_URL`)
- Знание Socket.IO, формата вызова инструментов OpenAI Chat Completions и API DHTMLX Gantt

## Как работает интеграция {#how-the-integration-works}

Каждое сообщение пользователя проходит через следующий процесс:

```text
сообщение пользователя
  -> фронтенд отправляет сообщение на бэкенд
  -> бэкенд вызывает модель с инструментами
  -> модель возвращает вызов инструмента
  -> бэкенд пересылает вызов инструмента на фронтенд
  -> фронтенд выполняет команду Gantt
  -> фронтенд возвращает результат
  -> бэкенд сохраняет результат
  -> бэкенд вызывает модель снова
  -> фронтенд получает ответ помощника
```

## Запуск демо {#run-the-demo}

Демо по адресу [DHTMLX/gantt-maker-ai-demo](https://github.com/DHTMLX/gantt-maker-ai-demo) поставляется с тремя режимами запуска — Docker (продакшен), Docker (разработка с горячей перезагрузкой) и обычный `npm` — они описаны в его [README](https://github.com/DHTMLX/gantt-maker-ai-demo#quick-start). Самый короткий путь:

```bash
git clone https://github.com/DHTMLX/gantt-maker-ai-demo.git
cd gantt-maker-ai-demo
cp .env.example .env
# отредактируйте .env и укажите OPENAI_API_KEY
docker compose up --build
```

Откройте `http://localhost`. Фронтенд слушает на порту 80, бэкенд — на порту 3001.

В остальной части этого руководства разбирается паттерн интеграции. Пути к файлам соответствуют структуре демо: `backend/server.ts`, `backend/helper.ts`, `backend/schemaList.ts`, `frontend/src/main.ts`, `frontend/src/chat-widget.ts`, `frontend/src/command-runner.ts`.

## Отправка сообщений пользователя {#sending-user-messages}

Фронтенд отправляет сообщения пользователя на бэкенд через Socket.IO. Сообщение содержит только ввод пользователя — дополнительные данные, такие как текущее состояние Gantt, запрашиваются отдельно по мере необходимости (см. ниже раздел [Команды с учётом состояния](#state-aware-commands)). В демо чат-виджет, встроенный в элемент `#chat_panel` ([`frontend/src/chat-widget.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/frontend/src/chat-widget.ts)), оборачивает этот вызов.

```ts
function sendUserMessage(message: string): void {
    if (!message) {
        return;
    }

    socket.emit('user_msg', JSON.stringify({ message }));
}
```

## Вызов модели {#call-the-model}

Бэкенд получает сообщения пользователя, сохраняет их в историю разговора и вызывает модель с доступными инструментами.

Клиент OpenAI читает `OPENAI_API_KEY`, `OPENAI_BASE_URL` и `OPENAI_MODEL` из окружения. Используйте `OPENAI_BASE_URL`, чтобы указать на любого провайдера, который предоставляет API OpenAI Chat Completions. 

```ts
const history = new Map<string, ChatCompletionMessageParam[]>();

function getHistory(socketId: string) {
    if (!history.has(socketId)) {
        history.set(socketId, [
            {
                role: 'system',
                content: `
                    You control a Gantt chart using tools.

                    Rules:
                    - Use tools to perform actions.
                    - Do not describe actions in text if a tool can be used.
                    - Prefer calling tools over explaining.
                `
            }
        ]);
    }

    return history.get(socketId);
}

socket.on('user_msg', async (payload: UserMsgPayload | string) => {
    const { message } = typeof payload === 'string' ? JSON.parse(payload) : payload;

    const history = getHistory(socket.id);

    saveMessage(socket.id, {
        role: 'user',
        content: message,
    });

    const response = await openai.chat.completions.create({
        model: MODEL,
        messages: history,
        tools: schemaList,
        tool_choice: 'auto',
    });

    const assistantMessage = response.choices[0].message;
    // assistantMessage may be a final reply or a request for tool calls.
    // We process it in the Conversation loop section below.
});
```

Системное сообщение сохраняется в истории разговора и добавляется только один раз за сессию.

:::note
Системный промпт демо более развёрнутый ([`backend/server.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/backend/server.ts)): он требует, чтобы модель сначала вызывала `get_gantt_state`, когда запрос зависит от существующих задач, возвращала фиксированное `SKIP_MESSAGE`, если подходящего инструмента нет, и ограничивала финальные ответы 1–2 предложениями простого текста.
:::

## Схема инструментов {#tool-schema}

Бэкенд определяет инструменты, которые может вызывать модель. Каждый инструмент описывает допустимое действие и его параметры. Файл [`backend/schemaList.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/backend/schemaList.ts) из демо определяет 27 таких инструментов — CRUD для задач, зависимости, стили, шкалы, планирование, экспорт — но паттерн интеграции одинаковый независимо от объёма. Начинаем с `zoom` как простейшего примера, а затем переходим к `update_tasks` для случая с учётом состояния.

```ts
export const schemaList = [
    {
        type: 'function',
        function: {
            name: 'zoom',
            description: 'Change the Gantt zoom level or fit the chart into view.',
            parameters: {
                type: 'object',
                additionalProperties: false,
                properties: {
                    level: {
                        type: 'string',
                        enum: ["hour", "day", "week", "month", "quarter", "year", "fit"],
                    },
                },
                required: ['level'],
            },
        },
    },
];
```

## Пересылка вызовов инструментов {#forward-tool-calls}

Когда модель возвращает вызов инструмента, бэкенд разбирает его аргументы и пересылает их на фронтенд, затем ждёт результат.

```ts
// Проверяем, что модель вернула JSON-объект в качестве аргументов.
function parseToolArguments(rawArgs: string): Record<string, unknown> {
    const parsed = JSON.parse(rawArgs);

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('Tool arguments must be a JSON object');
    }

    return parsed as Record<string, unknown>;
}

// Отправляем вызов инструмента на фронтенд через Socket.IO и ждём ack
// callback. Отклоняем, если результат не поступит в течение тайм-аута.
function requestClientToolExecution(
    socket: Socket,
    payload: ClientToolRequest
): Promise<ClientToolResult> {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
            reject(new Error(`Timed out waiting for tool result: ${payload.cmd}`));
        }, 15000);

        socket.emit('tool_call', payload, (result: ClientToolResult | undefined) => {
            clearTimeout(timeout);

            if (!result) {
                reject(new Error(`No tool result received for: ${payload.cmd}`));
                return;
            }
            resolve(result);
        });
    });
}

// разбираем вызов инструмента от модели и передаём его на фронтенд.
async function executeToolCall({
    socket,
    call,
}: {
    socket: Socket;
    call: ChatCompletionMessageToolCall;
}): Promise<ClientToolResult> {
    return requestClientToolExecution(socket, {
        toolCallId: call.id,
        cmd: call.function.name,
        params: parseToolArguments(call.function.arguments),
    });
}
```

:::note
Демо вынесло `TIMEDOUT_SECONDS = 15_000` в [`backend/constants.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/backend/constants.ts) и считает `parseToolArguments` и `requestClientToolExecution` приватными помощниками — экспортируется только `executeToolCall`. 15-секундный предел учитывает сетевые задержки и время отрисовки Gantt; ужесточайте его только если у вас есть уверенность в скорости фронтенда.
:::

## Исполнитель команд {#command-runner}

Исполнитель команд определяет, как вызовы инструментов сопоставляются с вызовами API DHTMLX Gantt. Он служит границей между выводом модели и API Gantt.

Должны выполняться только предопределённые команды. Каждому имени инструмента на бэкенде должна соответствовать команда на фронтенде, а неизвестные команды должны отклоняться.


```ts
import type { GanttStatic } from '@dhx/trial-gantt';

export default function createCommandRunner(gantt: GanttStatic) {
    return function runCommand(cmd: string, params: Record<string, unknown>): void {
        switch (cmd) {
            case 'zoom':
                if (params.level === 'fit') {
                    gantt.ext.zoomToFit();
                } else {
                    gantt.ext.zoom.setLevel(params.level as string);
                }
                break;

            default:
                throw new Error(`Unsupported command: ${cmd}`);
        }
    };
}
```

Раннер подключается один раз при старте приложения:

```ts
const runCommand = createCommandRunner(gantt);
```

:::note
Раннер демо в ветке по умолчанию не выбрасывает ошибку, а записывает `console.warn("Unknown cmd:", cmd, args)`. Выброшенная ошибка доходит до модели как результат инструмента, что позволяет LLM извиниться или повторить попытку. Предупреждение не прерывает чат, но скрывает расхождение между списками команд бэкенда и фронтенда. Для реального приложения выберите подход, который подходит именно вам.
:::

## Выполнение команд {#execute-commands}

Фронтенд получает вызовы инструментов, выполняет запрошенную команду и возвращает результат через ack-обработчик Socket.IO. Ack — это сигнал бэкенду о том, что инструмент выполнился; без него общение останавливается до истечения тайм-аута. Успешная команда возвращает текущее состояние диаграммы через `gantt.serialize()`; неудачная команда возвращает ошибку.

```ts
socket.on('tool_call', (payload: ClientToolRequest, ack?: (result: ClientToolResult) => void) => {
    try {
        runCommand(payload.cmd, payload.params);

        ack?.({
            ok: true,
            cmd: payload.cmd,
            data: gantt.serialize(),
        });
    } catch (error) {
        ack?.({
            ok: false,
            cmd: payload.cmd,
            error: error instanceof Error ? error.message : String(error),
        });
    }
});
```

## Цикл диалога {#conversation-loop}

Вызовы инструментов являются частью диалога, а не итоговым ответом помощника. После выполнения команды результат сохраняется в истории разговора и отправляется модели.

Модель может запросить несколько вызовов инструментов подряд: например, обновление, зависящее от состояния, разворачивается в `get_gantt_state`, за которым следует `update_tasks`. Бэкенд повторяет цикл выполнения, пока модель не вернёт сообщение без вызовов инструментов, но число повторов ограничено `MAX_TURNS`, чтобы некорректно работающая модель не могла бесконечно продолжать цикл.

```ts
const MAX_TURNS = 10;

for (let turn = 0; turn < MAX_TURNS; turn++) {
    const response = await openai.chat.completions.create({
        model: MODEL,
        messages: getHistory(socket.id),
        tools: schemaList,
        tool_choice: 'auto',
    });

    const message = response.choices[0].message;

    // Больше нет вызовов инструментов → отправляем финальный ответ и прекращаем.
    if (!message.tool_calls?.length) {
        socket.emit('assistant_msg', message.content ?? '');
        saveMessage(socket.id, { role: 'assistant', content: message.content ?? '' });
        return;
    }

    // Сохраняем шаг помощника, который вызвал вызовы инструментов.
    saveMessage(socket.id, {
        role: 'assistant',
        content: null,
        tool_calls: message.tool_calls,
    });

    // Выполняем каждый вызов инструмента и сохраняем результат обратно в историю.
    for (const call of message.tool_calls) {
        try {
            const result = await executeToolCall({ socket, call });
            saveMessage(socket.id, {
                role: 'tool',
                tool_call_id: call.id,
                content: JSON.stringify(result),
            });
        } catch (err) {
            saveMessage(socket.id, {
                role: 'tool',
                tool_call_id: call.id,
                content: JSON.stringify({ ok: false, error: String(err) }),
            });
        }
    }
}

// Цикл исчерпал себя без финального ответа.
socket.emit('assistant_msg', 'Request required too many steps. Please try a simpler command.');
```

Цикл охватывает и первый вызов модели из предыдущего раздела — этот вызов теперь выполняется при `turn === 0`, поэтому разделы "Вызов модели" и "Цикл диалога" описывают один и тот же вызов `openai.chat.completions.create()` с двух сторон.

## Меры защиты {#safeguards}

Интеграции для продакшена нужно несколько защитных механизмов поверх базового цикла:

- **Ограниченный цикл.** `MAX_TURNS` (выше) ограничивает, сколько циклов «вызов инструмента — ответ» может инициировать одно сообщение пользователя.
- **Изоляция сессий по каждому клиенту.** Храните историю в `Map<socketId, ChatMessages>`, индексируемом `socket.id`, чтобы одновременные пользователи не видели контекст друг друга. Демонстрационная реализация `sessionMessagesByClient` в [`backend/helper.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/backend/helper.ts) делает это.
- **Тайм-аут бездействия.** Удаляйте историю сессии после периода неактивности (демо использует 30 минут), чтобы ограничить использование памяти и избежать устаревшего состояния, когда возвращается давно отключившийся клиент.
- **Обрезка истории.** Бюджеты токенов ограничены. Обрезайте по *блокам* — каждое сообщение пользователя и полный ответ помощника на него (включая любую цепочку вызовов инструментов и их результатов) составляют один блок — так вы никогда не разрежете цикл вызова инструмента на границе обрезки. Держите системное сообщение закреплённым на индексе 0. Функция `trimHistory()` из демо в [`backend/helper.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/backend/helper.ts) сохраняет последние `MAX_MESSAGES = 20` блоков.
- **Проверка аргументов инструмента.** Вспомогательная функция `parseToolArguments` выше проверяет лишь то, что аргументы являются JSON-объектом. Помимо этого, валидируйте их по JSON-схеме, которую вы зарегистрировали для модели, или смиритесь с тем, что некорректные аргументы раннер будет отлавливать на границе.

## Команды с учётом состояния {#state-aware-commands}

Некоторые команды не зависят от текущего состояния диаграммы (например, `zoom`). Команды, изменяющие существующие задачи, требуют доступа к текущему состоянию Gantt, чтобы модель могла ссылаться на идентификаторы задач и подготавливать обновления.

Инструмент `get_gantt_state` возвращает текущее состояние через `gantt.serialize()` без изменения диаграммы. Затем модель может вызвать `update_tasks`, чтобы применить изменения на основании этого состояния.

```text
Пользователь: Переместить задачу QA на два дня позже
  -> get_gantt_state
  -> результат инструмента (gantt.serialize())
  -> update_tasks
  -> результат инструмента с обновлённым gantt.serialize()
  -> финальный ответ помощника
```

Схема инструментов для чтения текущего состояния:

```ts
{
    type: 'function',
    function: {
        name: 'get_gantt_state',
        description: 'Return the current Gantt tasks and links.',
        parameters: {
            type: 'object',
            additionalProperties: false,
            properties: {},
        },
    },
}
```

Схема инструментов для обновления существующих задач:

```ts
{
    type: 'function',
    function: {
        name: 'update_tasks',
        description: 'Update existing Gantt tasks by id.',
        parameters: {
            type: 'object',
            additionalProperties: false,
            properties: {
                tasks: {
                    type: 'array',
                    items: {
                        type: 'object',
                        additionalProperties: false,
                        properties: {
                            id: { type: ['string', 'number'] },
                            text: { type: 'string' },
                            start_date: { type: 'string', format: 'date' },
                            duration: { type: 'number' },
                            progress: {
                                type: 'number',
                                minimum: 0,
                                maximum: 1,
                            },
                        },
                        required: ['id'],
                    },
                },
            },
            required: ['tasks'],
        },
    },
}
```

Ветки case исполнителя команд на фронтенде:

```ts
case 'get_gantt_state':
    break;

case 'update_tasks':
    gantt.batchUpdate(() => {
        for (const task of params.tasks as Array<Record<string, unknown>>) {
            const taskId = task.id as string | number;

            if (!gantt.isTaskExists(taskId)) {
                throw new Error(`Task does not exist: ${taskId}`);
            }

            const existingTask = gantt.getTask(taskId);
            Object.assign(existingTask, task);
            gantt.updateTask(taskId);
        }
    });
    break;
```

:::note
Данный пример `update_tasks` сделан намеренно минимальным. Раннер демо в [`frontend/src/command-runner.ts`](https://github.com/DHTMLX/gantt-maker-ai-demo/blob/main/frontend/src/command-runner.ts) добавляет необходимые для продакшена доработки: он пропускает задачи типа `"project"` (пересчитываются из дочерних), парсит входящие даты через `gantt.templates.parse_date` и вызывает `gantt.calculateEndDate`, чтобы сохранить согласованность между `start_date`, `end_date` и `duration`, когда модель отправляет не все из них. Позаимствуйте эту логику, когда будете подключать этот паттерн к реальной диаграмме.

Gantt принимает как объекты `Date`, так и строки ISO 8601 "из коробки". Для других форматов строк настройте `gantt.config.date_format` и переопределите `gantt.templates.parse_date`.
:::

## Устранение неполадок {#troubleshooting}

**Бэкенд ждёт результат инструмента до истечения тайм-аута.** Фронтенд не вызывает ack-колбэк. Каждая ветка обработчика `socket.on('tool_call')` — включая блок catch — должна вызывать `ack()`.

**Модель возвращает текст вместо вызова инструмента.** Бэкенд не передает `tools` в `chat.completions.create()`, либо `tool_choice` не равен `'auto'`. Мелкие модели (например, `gpt-4.1-nano`) также склонны ошибаться; попробуйте сначала `gpt-5-nano` или `gpt-4.1-mini`.

**Команда кажется успешной, но диаграмма Ганта не меняется.** Раннер возвращает `{ ok: true }` для неподдерживаемой команды. Сделайте так, чтобы ветка по умолчанию в `switch` завершалась отказом (throw или warn), и убедитесь, что каждому имени инструмента на бэкенде соответствует ветка case на фронтенде.

**`JSON.parse` падает при чтении аргументов инструмента.** Верните детерминированную ошибку или сохраните `{ ok: false, error }` как результат инструмента, чтобы модель могла восстановиться, а не застрять.

**Модель обновляет неверную задачу.** Интеграция пропускает шаг чтения состояния (`get_gantt_state`) или валидацию идентификатора задачи на фронтенде. Добавьте правило `MUST call get_gantt_state first` в системный промпт и проверьте `gantt.isTaskExists()` в раннере.

## Резюме {#summary}

Интеграция подключает помощника на базе ИИ к DHTMLX Gantt через серверные вызовы инструментов и выполнение команд на клиенте.

Бэкенд обрабатывает вызовы модели, схемы инструментов и историю разговора. Фронтенд выполняет утверждённые команды на экземпляре Gantt и возвращает текущее состояние диаграммы.

Исполнитель команд определяет границу между выводом модели и API Gantt: разрешено изменять диаграмму только явно поддерживаемыми командами.

После каждого вызова инструмента бэкенд сохраняет результат и вызывает модель снова, чтобы итоговый ответ помощника основывался на фактическом результате выполнения.

## Связанные материалы {#related-materials}

- [Онлайн-демо Gantt Maker с ИИ](https://dhtmlx.com/docs/demo/ai-gantt-maker/)
- [Gantt Maker AI Demo на GitHub](https://github.com/DHTMLX/gantt-maker-ai-demo) - полный исходный код описанной здесь интеграции
- [Demo README](https://github.com/DHTMLX/gantt-maker-ai-demo#readme) - установка, переменные окружения, режимы запуска через Docker и npm
- [Документация DHTMLX Gantt](https://docs.dhtmlx.com/gantt/)
- [OpenAI API - вызов функций](https://developers.openai.com/api/docs)
- [Документация Socket.IO](https://socket.io/docs/v4/)
