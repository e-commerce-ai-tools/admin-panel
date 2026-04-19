import { IProductBase, ProductBase } from "./ProductBase";
import { IOption, Option } from "./Option";

export interface IMultipleOptionsProduct extends IProductBase {
  generalOptionsName: string;
  options: IOption[];
}

export class MultipleOptionsProduct
  extends ProductBase
  implements IMultipleOptionsProduct
{
  generalOptionsName: string;
  options: Option[];

  constructor({ generalOptionsName, options = [], ...product }: IMultipleOptionsProduct) {
    super(product);
    this.generalOptionsName = generalOptionsName;
    this.options = options.map(Option.of);
  }

  get count() {
    return this.options.reduce((sum, record) => sum + record.count, 0);
  }

  static of(data: IMultipleOptionsProduct) {
    return new MultipleOptionsProduct(data);
  }
}
