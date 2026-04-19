import useSearch from "./useSearch";

const useClientFilter = () => {
  const [search] = useSearch();
  return { search: search as string | undefined };
};

export default useClientFilter;
