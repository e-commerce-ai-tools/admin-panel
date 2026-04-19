export type ValidatorCallback = (message?: string) => void;
export type Condition<T> = (value: T) => boolean;

export const validator =
  <T>(condition: Condition<T>, message: string) =>
  (_: any, value: T, callback: ValidatorCallback) => {
    return condition(value) ? Promise.resolve() : Promise.reject(message);
  };

export const validatorGenerator =
  <T>(condition: Condition<T>) =>
  (message: string) => ({
    validator: validator(condition, message),
  });
