import React from "react";
import "./style.css";
import { useMount, useUnmount } from "ahooks";

const CLASS_NAME = "acid-background";

type Props = {
  children?: React.ReactNode;
};

const AcidBackground = ({ children }: Props) => {
  useMount(() => document.body.classList.add(CLASS_NAME));
  useUnmount(() => document.body.classList.remove(CLASS_NAME));

  return <>{children}</>;
};

export default AcidBackground;
