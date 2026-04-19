import useHidden from "./useHidden";

const useCategoryFilter = () => {
  const [isHidden] = useHidden();
  return {
    isHidden:
      isHidden && (isHidden === "true" || isHidden === "false")
        ? JSON.parse(isHidden)
        : undefined,
  };
};

export default useCategoryFilter;
