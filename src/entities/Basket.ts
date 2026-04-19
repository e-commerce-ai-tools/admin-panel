import { IProduct } from "./Product";
import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";

interface IBasketItem {
  product: IProduct;
  option?: string;
  count: number;
}

class BasketItem {
  product: IProduct;
  option?: string;
  count: number;

  constructor({ product, option, count }: IBasketItem) {
    this.product = product;
    this.option = option;
    this.count = count;
  }

  static of(option: IBasketItem) {
    return new BasketItem(option);
  }
}

export interface IBasket extends IBaseEntity {
  client: string;
  items: IBasketItem[];
}

export class Basket extends BaseEntity {
  client: string;
  items: BasketItem[];

  constructor({ client, items, ...basket }: IBasket) {
    super(basket);
    this.client = client;
    this.items = items.map(BasketItem.of);
  }

  static of(product: IBasket): Basket {
    return new Basket(product);
  }
}
