import { ISingleOptionProduct, SingleOptionProduct } from "./SingleOptionProduct";
import {
  IMultipleOptionsProduct,
  MultipleOptionsProduct,
} from "./MultipleOptionsProduct";

export const ProductTypes: Record<
  "SINGLE_OPTION_PRODUCT" | "MULTIPLE_OPTIONS_PRODUCT",
  ProductType
> = {
  SINGLE_OPTION_PRODUCT: "SingleOptionProduct",
  MULTIPLE_OPTIONS_PRODUCT: "MultipleOptionsProduct",
};

export type ProductType = "SingleOptionProduct" | "MultipleOptionsProduct";

export type IProduct = ISingleOptionProduct | IMultipleOptionsProduct;
export type Product = SingleOptionProduct | MultipleOptionsProduct;

export class ProductFactory {
  static of(data: IProduct): Product {
    return data.type === ProductTypes.MULTIPLE_OPTIONS_PRODUCT
      ? MultipleOptionsProduct.of(data as IMultipleOptionsProduct)
      : SingleOptionProduct.of(data as ISingleOptionProduct);
  }

  static plain(data?: Product) {
    if (!data) {
      return { isHidden: false, type: ProductTypes.SINGLE_OPTION_PRODUCT };
    }

    const basePlain = {
      ...data,
      category: data.category.id,
      price: data.price,
    };

    if (data.type === ProductTypes.SINGLE_OPTION_PRODUCT) {
      const singleOptionProduct = data as SingleOptionProduct;
      return {
        ...basePlain,
        type: ProductTypes.SINGLE_OPTION_PRODUCT,
        warehouse: singleOptionProduct.warehouse,
      };
    } else if (data.type === ProductTypes.MULTIPLE_OPTIONS_PRODUCT) {
      const multipleOptionsProduct = data as MultipleOptionsProduct;
      return {
        ...basePlain,
        type: ProductTypes.MULTIPLE_OPTIONS_PRODUCT,
        options: multipleOptionsProduct.options.map(option => ({
          id: option.id,
          name: option.name,
          warehouse: option.warehouse,
        }))
      };
    }
    return basePlain;
  }
}
