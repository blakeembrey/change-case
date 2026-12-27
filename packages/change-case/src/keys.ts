import * as changeCase from "./index.js";

const isObject = (object: unknown) =>
  object !== null && typeof object === "object";

function changeKeysFactory<
  Options extends changeCase.Options = changeCase.Options,
>(
  changeCase: (input: string, options?: changeCase.Options) => string,
): (object: unknown, depth?: number, options?: Options) => unknown {
  return function changeKeys(
    object: unknown,
    depth = 1,
    options?: Options,
  ): unknown {
    if (depth === 0 || !isObject(object)) return object;

    if (Array.isArray(object)) {
      return object.map((item) => changeKeys(item, depth - 1, options));
    }

    const result: Record<string, unknown> = Object.create(
      Object.getPrototypeOf(object),
    );

    Object.keys(object as object).forEach((key) => {
      const value = (object as Record<string, unknown>)[key];
      const changedKey = changeCase(key, options);
      const changedValue = changeKeys(value, depth - 1, options);
      result[changedKey] = changedValue;
    });

    return result;
  };
}

export const camelCase = changeKeysFactory<changeCase.PascalCaseOptions>(
  changeCase.camelCase,
);
export const capitalCase = changeKeysFactory(changeCase.capitalCase);
// Keep the existing key mapping: changing it can merge distinct properties.
export const constantCase = changeKeysFactory((input, options) =>
  changeCase.constantCase(input, {
    delimiter: options?.delimiter,
    locale: options?.locale,
    prefixCharacters: options?.prefixCharacters,
    suffixCharacters: options?.suffixCharacters,
    split:
      options?.split ??
      (options?.separateNumbers
        ? changeCase.splitSeparateNumbers
        : changeCase.split),
  }),
);
export const dotCase = changeKeysFactory(changeCase.dotCase);
export const trainCase = changeKeysFactory(changeCase.trainCase);
export const noCase = changeKeysFactory(changeCase.noCase);
export const kebabCase = changeKeysFactory(changeCase.kebabCase);
export const pascalCase = changeKeysFactory<changeCase.PascalCaseOptions>(
  changeCase.pascalCase,
);
export const pathCase = changeKeysFactory(changeCase.pathCase);
export const sentenceCase = changeKeysFactory(changeCase.sentenceCase);
export const snakeCase = changeKeysFactory(changeCase.snakeCase);
