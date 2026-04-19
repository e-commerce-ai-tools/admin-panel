import useSearch from "./useSearch";

const usePackageFilter = () => {
  const [search] = useSearch();
  return {
    search: search as string | undefined,
  };
};

export default usePackageFilter;
