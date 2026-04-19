import { BaseEntity, IBaseEntity } from "../../utils/entities/base.entity";
import { Category, ICategory } from "../Category";
import { ProductType } from "./Product";

export interface IProductBase extends IBaseEntity {
  name: string;
  alias: string;
  description?: string;
  price: number;
  category: ICategory | string;
  type: ProductType;
  isHidden: boolean;
}

export class ProductBase extends BaseEntity implements IProductBase {
  alias: string;
  category: Category;
  description?: string;
  type: ProductType;
  isHidden: boolean;
  name: string;
  price: number;

  constructor(product: IProductBase) {
    super(product);

    this.name = product.name;
    this.alias = product.alias;
    this.description = product.description;
    this.price = product.price;
    this.type = product.type;
    this.isHidden = product.isHidden;

    this.category = ProductBase.covertCategory(product.category);
  }

  static covertCategory(category: string | ICategory) {
    const data =
      typeof category === "string" ? ({ id: category } as ICategory) : category;

    return Category.of(data);
  }
}
