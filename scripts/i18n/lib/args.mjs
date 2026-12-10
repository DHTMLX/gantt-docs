// spec.values maps a value option to its key, spec.flags a boolean option, spec.lists a repeatable
// value option; spec.positional names the key that collects bare arguments.
export function parseArguments(args, spec) {
  const values = spec.values ?? {};
  const flags = spec.flags ?? {};
  const lists = spec.lists ?? {};
  const options = {};
  for (const key of Object.values(lists)) options[key] = [];
  if (spec.positional) options[spec.positional] = [];

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === "--help" || argument === "-h") {
      options.help = true;
      continue;
    }
    if (Object.hasOwn(flags, argument)) {
      const key = flags[argument];
      if (options[key]) throw new Error(`${argument} was provided more than once`);
      options[key] = true;
      continue;
    }
    if (Object.hasOwn(lists, argument)) {
      options[lists[argument]].push(requireValue(args, ++index, argument));
      continue;
    }
    if (Object.hasOwn(values, argument)) {
      const key = values[argument];
      if (options[key] !== undefined) throw new Error(`${argument} was provided more than once`);
      options[key] = requireValue(args, ++index, argument);
      continue;
    }
    if (spec.positional && !argument.startsWith("-")) {
      options[spec.positional].push(argument);
      continue;
    }
    throw new Error(`unknown argument: ${argument}`);
  }

  return options;
}

export function requireOptions(options, keys) {
  for (const key of keys) {
    if (!options[key]) throw new Error(`--${toKebabCase(key)} is required`);
  }
}

function requireValue(args, index, option) {
  const value = args[index];
  if (value === undefined || value.length === 0) throw new Error(`${option} requires a value`);
  return value;
}

function toKebabCase(value) {
  return value.replace(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`);
}
