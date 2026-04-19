import { validatorGenerator } from "./index";

export const notEmptyArrayValidator = validatorGenerator<any[] | undefined>(
  (arr) => !!arr && arr.length !== 0,
);
