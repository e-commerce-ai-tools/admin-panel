import React from "react";
import { PageHeader } from "@ant-design/pro-components";
import AppHeader from "../../../layout/AppHeader";
import RefreshButton from "../../../components/common/buttons/RefreshButton";
import Search from "../../../components/common/filters/SearchFilter";

interface Props {
  refresh: () => void;
}

const Header: React.FC<Props> = ({ refresh }) => (
  <AppHeader>
    <PageHeader
      title="Клієнти"
      extra={[<Search key="search" />, <RefreshButton key="refresh" refresh={refresh} />]}
    />
  </AppHeader>
);

export default Header;
