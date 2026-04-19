import { useUpdateSingleOptionProduct } from "./update-single-option-product.mutation";
import { useUpdateMultipleOptionsProduct } from "./update-multiple-options-product.mutation";
import { ISingleOptionProduct } from "../../../entities/product/SingleOptionProduct";
import {
  IMultipleOptionsProduct,
} from "../../../entities/product/MultipleOptionsProduct";
import { ProductTypes } from "../../../entities/product/Product";
import { useCallback } from "react";

const useUpdateProduct = (id: string) => {
  const [updateSingleOptionProduct, result1] = useUpdateSingleOptionProduct();
  const [updateMultipleOptionsProduct, result2] = useUpdateMultipleOptionsProduct();

  const update = useCallback(
    (productData: any) => {
      const { type, price, warehouse, options, ...data } = productData;
      const product = { ...data, price: parseFloat(price as any) };

      if (type === ProductTypes.SINGLE_OPTION_PRODUCT) {
        return updateSingleOptionProduct({
          variables: { id, product: { ...product, warehouse: parseInt(warehouse) } as ISingleOptionProduct },
        });
      }

      if (type === ProductTypes.MULTIPLE_OPTIONS_PRODUCT) {
        const transformedOptions = options.map((option: any) => ({
          id: option.id,
          name: option.name,
          warehouse: parseInt(option.warehouse),
        }));

        return updateMultipleOptionsProduct({
          variables: {
            id,
            product: { ...product, options: transformedOptions } as IMultipleOptionsProduct,
          },
        });
      }

      return Promise.resolve();
    },
    [updateSingleOptionProduct, updateMultipleOptionsProduct, id],
  );

  const loading = result1.loading || result2.loading;
  const error = result1.error || result2.error;

  return { update, loading, error };
};

export default useUpdateProduct;
