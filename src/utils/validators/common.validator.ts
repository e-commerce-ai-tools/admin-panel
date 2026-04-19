export const requiredValidator = (fieldName: string) => ({
  required: true,
  message: `${fieldName} є обов'язковим полем`,
});
