import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";

export const ActivityTypes = {
  start: "START_ACTION",
  categories: "CATEGORIES_ACTION",
  info: "INFO_ACTION",
  products: "PRODUCTS_ACTION",
  product: "PRODUCT_ACTION",
  error: "ERROR_ACTION",
  addItem: "ADD_ITEM_ACTION",
  basket: "BASKET_ACTION",
  editBasket: "EDIT_BASKET_ACTION",
  menu: "MENU_ACTION",
  editItem: "EDIT_ITEM_ACTION",
  deleteItem: "DELETE_ITEM_ACTION",
};

export interface IActivity extends IBaseEntity {
  type: string;
  client: string;
  payload?: Record<string, string>;
}

export class Activity extends BaseEntity {
  type: string;
  client: string;
  payload?: Record<string, string>;

  constructor({ type, client, payload, ...baseEntity }: IActivity) {
    super(baseEntity);
    this.type = type;
    this.client = client;
    this.payload = payload;
  }

  static of(client: IActivity): Activity {
    return new Activity(client);
  }
}
