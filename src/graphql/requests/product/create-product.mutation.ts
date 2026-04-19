import { useCreateSingleOptionProduct } from "./create-single-option-product.mutation";
import { useCreateMultipleOptionsProduct } from "./create-multiple-options-product.mutation";
import { useCallback } from "react";
import { ISingleOptionProduct } from "../../../entities/product/SingleOptionProduct";
import { IMultipleOptionsProduct } from "../../../entities/product/MultipleOptionsProduct";
import { ProductTypes } from "../../../entities/product/Product";

const useCreateProduct = () => {
  const [createSingleOptionProduct, result1] = useCreateSingleOptionProduct();
  const [createMultipleOptionsProduct, result2] = useCreateMultipleOptionsProduct();

  const create = useCallback(
    (productData: any) => {
      const { type, price, warehouse, options, ...data } = productData;
      const product = { ...data, price: parseFloat(price as any) };

      if (type === ProductTypes.SINGLE_OPTION_PRODUCT) {
        return createSingleOptionProduct({
          variables: { product: { ...product, warehouse: parseInt(warehouse) } as ISingleOptionProduct },
        });
      }

      if (type === ProductTypes.MULTIPLE_OPTIONS_PRODUCT) {
        const transformedOptions = options.map((option: any) => ({
          id: option.id,
          name: option.name,
          warehouse: parseInt(option.warehouse),
        }));

        return createMultipleOptionsProduct({
          variables: {
            product: { ...product, options: transformedOptions } as IMultipleOptionsProduct,
          },
        });
      }
      return Promise.resolve();
    },
    [createMultipleOptionsProduct, createSingleOptionProduct],
  );

  const loading = result1.loading || result2.loading;
  const error = result1.error || result2.error;

  return { create, loading, error };
};

export default useCreateProduct;
