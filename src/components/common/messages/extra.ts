import { message } from "antd";

export const successfullySavedMessage = () => message.success("Успішно збережено", 2);
export const successfullyDeletedMessage = () => message.success("Успішно видалено", 2);
export const somethingWentWrongMessage = () =>
  message.error("Упс.. щось пішло не так", 2);
