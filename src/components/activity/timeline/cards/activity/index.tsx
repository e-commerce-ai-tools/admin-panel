import { Activity, ActivityTypes } from "../../../../../entities/Activity";
import defaultActivityCard from "./default";
import startActivityCard from "./start";
import infoActivityCard from "./info";
import categoriesActivityCard from "./categories";
import productsActivityCard from "./products";
import productActivityCard from "./product";
import errorActivityCard from "./error";
import addItemActivityCard from "./additem";
import basketActivityCard from "./basket";
import editBasketActivityCard from "./editBasket";
import menuActivityCard from "./menu";
import deleteItemActivityCard from "./deleteItem";

const activityCard = (activity: Activity) => {
  if (activity.type === ActivityTypes.start) {
    return startActivityCard(activity);
  }

  if (activity.type === ActivityTypes.info) {
    return infoActivityCard(activity);
  }

  if (activity.type === ActivityTypes.categories) {
    return categoriesActivityCard(activity);
  }

  if (activity.type === ActivityTypes.products) {
    return productsActivityCard(activity);
  }

  if (activity.type === ActivityTypes.product) {
    return productActivityCard(activity);
  }

  if (activity.type === ActivityTypes.error) {
    return errorActivityCard(activity);
  }

  if (activity.type === ActivityTypes.addItem) {
    return addItemActivityCard(activity);
  }

  if (activity.type === ActivityTypes.basket) {
    return basketActivityCard(activity);
  }

  if (activity.type === ActivityTypes.editBasket) {
    return editBasketActivityCard(activity);
  }

  if (activity.type === ActivityTypes.menu) {
    return menuActivityCard(activity);
  }

  if (activity.type === ActivityTypes.editItem) {
    return editBasketActivityCard(activity);
  }

  if (activity.type === ActivityTypes.deleteItem) {
    return deleteItemActivityCard(activity);
  }

  return defaultActivityCard(activity);
};

export default activityCard;
