import { BaseEntity, IBaseEntity } from "../utils/entities/base.entity";
import { Category, ICategory } from "./Category";

export const ProductTypes = {
  SINGLE_OPTION: "SINGLE_OPTION",
  MULTIPLE_OPTIONS: "MULTIPLE_OPTIONS",
};

export type ProductType = "SINGLE_OPTION" | "MULTIPLE_OPTIONS";

interface ProductOption {
  name: number;
  subOptions: {
    cost: number | string;
    count: number | string;
  }[];
}

export interface IProduct extends IBaseEntity {
  name: string;
  alias: string;
  description?: string;
  price: number | string;
  category: ICategory | string;
  type: ProductType;
  options: ProductOption[];
  isHidden: boolean;
}

export class Product extends BaseEntity {
  name: string;
  alias: string;
  description?: string;
  price: number;
  category: Category;
  type: ProductType;
  options: ProductOption[];
  isHidden: boolean;

  constructor({ category, ...product }: IProduct) {
    super(product);

    this.name = product.name;
    this.alias = product.alias;
    this.description = product.description;
    this.price = product.price as number;
    this.category = Category.of(
      typeof category === "string" ? ({ id: category } as ICategory) : category,
    );
    this.type = product.type;
    this.options = product.options;
    this.isHidden = product.isHidden;
  }

  public get totalCount(): number {
    return this.options.reduce((sum, { subOptions }) => {
      return sum + subOptions.reduce((sum, option) => sum + (option.count as number), 0);
    }, 0);
  }

  static of(product: IProduct): Product {
    return new Product(product);
  }

  static plain(product?: Product): IProduct | {} {
    return product
      ? {
          ...BaseEntity.plain(product),
          ...product,
          price: product.price.toString(10),
          category: product.category.id,
          options: product.options.map(({ name, subOptions }) => ({
            name,
            subOptions: subOptions.map((subOption) => ({
              cost: subOption.cost.toString(10),
              count: subOption.count.toString(10),
            })),
          })),
        }
      : { isHidden: true };
  }

  static dto(product: any): IProduct {
    return {
      isHidden: false,
      ...product,
      price: parseFloat(product.price as string),
      options: product.options.map((option: any) => ({
        ...option,
        subOptions: option.subOptions.map((subOption: any) => ({
          cost: parseFloat(subOption.cost as string),
          count: parseFloat(subOption.count as string),
        })),
      })),
    };
  }
}
