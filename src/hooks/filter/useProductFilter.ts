import useHidden from "./useHidden";
import useSearch from "./useSearch";
import useCategory from "./useCategory";

const useProductFilter = () => {
  const [search] = useSearch();
  const [category] = useCategory();
  const [isHidden] = useHidden();
  return {
    category: category as string | undefined,
    search: search as string | undefined,
    isHidden:
      isHidden && (isHidden === "true" || isHidden === "false")
        ? JSON.parse(isHidden)
        : undefined,
  };
};

export default useProductFilter;
