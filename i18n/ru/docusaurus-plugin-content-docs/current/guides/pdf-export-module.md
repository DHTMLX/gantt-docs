---
title: "Модуль экспорта для PDF, PNG, Excel и iCal"
sidebar_label: "Модуль PDF/PNG/Excel"
---

# Модуль экспорта для PDF, PNG, Excel и iCal

Этот экспортный модуль может экспортировать данные в файлы PDF, PNG, Excel и iCal. Его можно установить на любой платформе как приложение Node.js или как образ Docker.

Он не включает функциональность импорта/экспорта для файлов MS Project и Primavera. Если вам нужна такая функциональность, следует использовать соответствующий экспортный модуль ([соответствующий экспортный модуль](guides/msp-export-module.md)) или наш онлайн-сервер.

:::note
Этот модуль пересылает запросы MS Project и Primavera P6 по адресу из переменной окружения `MSP_SERVICE_ENDPOINT`. Начиная с версии 0.9.0, у переменной нет значения по умолчанию: задайте в ней адрес онлайн-сервиса экспорта `https://export.dhtmlx.com/msproject` или своего модуля экспорта MS Project. Версии 0.8.4 и более ранние используют онлайн-сервис экспорта, когда переменная не задана. См. [Как два модуля работают вместе](guides/export-modules.md#service-topology).
:::


## Руководство по установке

Сначала вам нужно скачать и установить Node.js. Инструкции по установке можно найти [на их сайте](https://nodejs.org/en/).

Вы можете скачать экспортный модуль в разделе Клиентская зона на вкладке Загрузки. Ниже изображение:

![Скачивание экспортного модуля PDF](/img/pdf_export_module_download.png)

После загрузки этого файла распакуйте его в любом месте, затем откройте командную строку и перейдите в папку с экспортным модулем. Например:

~~~
cd C:\export_module
~~~

Затем вам нужно установить модули для приложения:

~~~
npm install
~~~

В версии 0.7.7 и более ранних нужно [установить дополнительные компоненты на компьютер без графического интерфейса](#using-server-without-graphical-interface).

Чтобы запустить модуль экспорта, используйте следующую команду:

~~~
npm start
~~~

Чтобы проверить, как это работает, можно открыть следующий URL: **http://localhost:3200/test**.

Или откройте главную страницу и нажмите ссылку Test: **http://localhost:3200**.

## Конфигурация {#configuration}

Модуль считывает свои настройки из переменных окружения, например:

~~~
PAGE_RENDER_TIMEOUT=600000 npm start
~~~

В Docker задайте переменные в секции `environment` файла `docker-compose.yml` или с помощью опции `-e` команды `docker run`. Все настройки описаны в файле README модуля.

В версии 0.9.0 добавлены эти настройки или изменены их значения по умолчанию. Проверьте их при обновлении модуля:

| Переменная | По умолчанию | Описание |
|---|---|---|
| `MSP_SERVICE_ENDPOINT` | нет | Адрес для запросов MS Project и Primavera P6. См. [Запросы MS Project и Primavera P6](guides/pdf-export-module-migration.md#msp-service-endpoint) |
| `PAGE_RENDER_TIMEOUT` | `300000` | Ограничение времени одной отрисовки в миллисекундах. `0` отключает его. См. [Тайм-ауты отрисовки](guides/pdf-export-module-migration.md#render-timeouts) |
| `PROTOCOL_TIMEOUT` | `600000` | Ограничение времени одной команды для Chrome в миллисекундах. `0` отключает его |
| `EXPORT_MAX_QUEUE` | `100` | Количество запросов, которые могут ожидать экспорта. `0` снимает ограничение. См. [Ограничение очереди](guides/pdf-export-module-migration.md#queue-limit) |
| `EXPORT_MAX_RENDER_DIMENSION`, `EXPORT_MAX_SLICE_COUNT`, `EXPORT_MAX_PDF_PAGES`, `EXPORT_MAX_TASKS`, `EXPORT_MAX_LINKS`, `EXPORT_MAX_COLUMNS` | См. [Ограничения размера экспорта](guides/pdf-export-module-migration.md#export-limits) | Ограничения для экспорта в PDF и PNG. `0` снимает ограничение |

## Использование сервера без графического интерфейса {#using-server-without-graphical-interface}

Этот раздел относится к версии 0.7.7 и более ранним, которые отрисовывают диаграмму с помощью Electron. Версия 0.8.0 и новее отрисовывает диаграмму с помощью Puppeteer в headless Chrome и не требует Xvfb.

Если вы планируете использовать экспортный модуль на безголовом сервере, нужно установить дополнительные компоненты. Ниже приведена команда для дистрибутивов на основе Debian:

~~~
apt-get install -y xvfb libgtk2.0-0 libgtk-3-0 libgbm-dev 
libnotify-dev libnss3 libxss1 libasound2 libxtst6 xauth
~~~

Ниже приведена команда для RPM-базированных дистрибутивов:

~~~
yum install -y xorg-x11-server-Xvfb gtk2-devel gtk3-devel 
libnotify-devel GConf2 nss libXScrnSaver alsa-lib
~~~

Затем нужно запустить его другой командой:

~~~
npm run start:docker
~~~

или

~~~
xvfb-run node index.js
~~~

## Решение проблем

### Старая версия Node.js

Модуль экспорта совместим с Node.js v22.12 и новее. Если у вас более старая версия, обновите Node.js.

### Экспорт MS Project возвращает "MSP service endpoint is not configured" {#ms-project-export-returns-msp-service-endpoint-is-not-configured}

Версия 0.9.0 и новее никуда не отправляет запросы MS Project и Primavera P6, пока вы не зададите переменную окружения `MSP_SERVICE_ENDPOINT`. См. [Запросы MS Project и Primavera P6](guides/pdf-export-module-migration.md#msp-service-endpoint).

### Экспорт завершается ошибкой "Page render timeout" или "Timeout trigger" {#export-fails-with-page-render-timeout-or-timeout-trigger}

Экспорт занял больше времени, чем `PAGE_RENDER_TIMEOUT`. Экспорт Gantt сообщает `Page render timeout`, экспорт Scheduler в PDF и PNG — `Timeout trigger`. В версии 0.9.0 и новее значение по умолчанию составляет 5 минут, когда переменная не задана. Для больших диаграмм увеличьте значение. Экспорт Gantt в PDF с `merge_pages` и экспорт Gantt в PNG с `slice_archive` могут вернуть неполный файл вместо ошибки. См. [Тайм-ауты отрисовки](guides/pdf-export-module-migration.md#render-timeouts).

### Экспорт завершается ошибкой "exceeds the server limit" {#export-fails-with-exceeds-the-server-limit}

В экспорте PDF или PNG больше задач, связей, столбцов грида, страниц PDF или фрагментов PNG, чем допускает модуль. Ошибка содержит имя счётчика, например `Task count`. Найдите это имя в таблице раздела [Ограничения размера экспорта](guides/pdf-export-module-migration.md#export-limits) и увеличьте переменную в той же строке.

### Запросы экспорта возвращают HTTP 503 {#export-requests-return-http-503}

Очередь ожидающих экспортов заполнена. Отправьте запрос позже или увеличьте `EXPORT_MAX_QUEUE`. См. [Ограничение очереди](guides/pdf-export-module-migration.md#queue-limit).

### Экспорт в PDF никогда не завершается

Если вы используете Windows с пользовательскими настройками DPI или шрифтами, в версии 0.6.7 и более ранних есть ошибка в компоненте Electron. Чтобы всё заработало, нужно установить более раннюю версию:

~~~
npm install electron@6.1
~~~

### Экспорт в PDF/PNG не работает на Mac M1

Эта проблема возникает в версии 0.6.7 и более ранних. Чтобы её устранить, обновите модуль экспорта.

Версия Electron, которую используют эти версии, не имеет сборок для архитектуры Darwin-ARM64. Если вы не можете обновить модуль, в качестве обходного решения можно попробовать установить Electron 11:

~~~
npm install electron@11
~~~

Базовый функционал экспорта должен работать, но мы не проверяли, будут ли все функции корректно работать с этой версией.

### Экспорт в PDF не работает

Причины могут быть разными. Необходимо проверить сообщения об ошибках.

Если вы получите одну из следующих ошибок:

* Failed to get crash dump id

* Electron crashed!

* Не удалось запустить Chrome

скорее всего, это означает, что браузер, который отрисовывает диаграмму, не может запуститься на вашем сервере:

- Версия 0.8.0 и новее отрисовывает диаграмму с помощью Puppeteer и выводит `Chrome launch failed` в свой консольный вывод. Проверьте, что на сервере есть системные библиотеки, которые нужны Chrome, см. [Chrome не запускается на Linux](https://pptr.dev/troubleshooting#chrome-doesnt-launch-on-linux) в документации Puppeteer.
- Версия 0.7.7 и более ранние отрисовывают диаграмму с помощью Electron. Если модуль экспорта работает на сервере без графического интерфейса, вам нужно [установить необходимые компоненты для использования экспорта в PDF и PNG](#using-server-without-graphical-interface).

Или можно собрать Docker-образ: он включает все компоненты, которые нужны модулю экспорта.

### Использование Docker-образа

Соберите Docker-образ следующей командой:

~~~
docker build -t dhtmlx/scheduler-gantt-export ./
~~~

Запустите Docker-образ следующей командой:

~~~
docker run -d -p 3200:3200 dhtmlx/scheduler-gantt-export
~~~

3200 — порт, на котором будет работать сервис внутри Docker.
