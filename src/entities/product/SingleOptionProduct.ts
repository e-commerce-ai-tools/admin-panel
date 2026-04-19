import { IProductBase, ProductBase } from "./ProductBase";

export interface ISingleOptionProduct extends IProductBase {
  warehouse: number;
}

export class SingleOptionProduct extends ProductBase implements ISingleOptionProduct {
  warehouse: number;

  constructor({ warehouse = 0, ...product }: ISingleOptionProduct) {
    super(product);

    this.warehouse = warehouse;
  }

  get count() {
    return this.warehouse;
  }

  static of(data: ISingleOptionProduct) {
    return new SingleOptionProduct(data);
  }
}
