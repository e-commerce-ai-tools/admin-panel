import React from "react";
import useTitle from "../../../hooks/useTitle";
import Header from "./header";
import Content from "./content";
import { useCategories } from "../../../graphql/requests/category/all.query";
import { Category } from "../../../entities/Category";
import usePagination from "../../../hooks/usePagination";
import useCategoryFilter from "../../../hooks/filter/useCategoryFilter";

const CategoryList: React.FC = () => {
  useTitle("Категорії");
  const { pagination } = usePagination();
  const filter = useCategoryFilter();
  const { data, loading, error } = useCategories(pagination, filter);

  return (
    <>
      <Header />
      <Content
        loading={loading}
        error={error}
        categories={data && data.categories.map(Category.of)}
        total={data && data.meta.total}
      />
    </>
  );
};

export default CategoryList;
