export const combine =
  (...functions: ((arg?: any) => void)[]) =>
  (arg?: any) =>
    functions.forEach((func) => func(arg));
