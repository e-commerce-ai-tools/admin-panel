import { validatorGenerator } from "./index";

export const positiveNumberValidator = validatorGenerator<string>(
  (value) => !!value && !(parseFloat(value) <= 0),
);
export const nonNegativeNumberValidator = validatorGenerator<string>(
  (value) => !!value && parseFloat(value) >= 0,
);
export const intValidator = validatorGenerator<string>(
  (value) => !!value && Number.isInteger(parseFloat(value)),
);
