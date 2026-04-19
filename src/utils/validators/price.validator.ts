import { validatorGenerator } from "./index";

export const priceValidator = validatorGenerator<string | number>((value) => {
  const isString = typeof value === "string";
  const newValue = isString ? (value as string) : !!value ? value.toString() : "";
  return !!newValue.match(/^\d{0,5}(?:\.\d{0,2}){0,1}$/);
});
