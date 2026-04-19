import { useTitle as usePageTitle } from "ahooks";
import { useMemo } from "react";

const DEFAULT_TITLE = "Acid House Store";

const generateTitle = (title?: string) =>
  title ? `${title} | ${DEFAULT_TITLE}` : DEFAULT_TITLE;

const useTitle = (title?: string) => {
  const pageTitle = useMemo(() => generateTitle(title), [title]);
  usePageTitle(pageTitle, { restoreOnUnmount: true });
};

export default useTitle;
