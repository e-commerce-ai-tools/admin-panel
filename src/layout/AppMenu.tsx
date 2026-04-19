import React from "react";
import { routes } from "../router/routes";
import {
  DatabaseOutlined,
  LogoutOutlined,
  NotificationOutlined,
  PieChartOutlined,
  UnorderedListOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Menu } from "antd";
import useActionDispatcher from "../hooks/useActionDispatcher";
import { clearAccessToken as clearAccessTokenAction } from "../redux/reducers/auth.reducer";
import { Link, useLocation } from "react-router-dom";

const defaultSelectedKeys = {
  [routes.dashboard]: "dashboard",
  [routes.notifications]: "notifications",
  [routes.order.list]: "orders",
  [routes.product.list]: "products",
  [routes.category.list]: "categories",
  [routes.package.list]: "packages",
  [routes.client.list]: "clients",
};

const defaultOpenKeys = {
  [routes.product.list]: "content",
  [routes.category.list]: "content",
  [routes.package.list]: "content",
};

const AppMenu: React.FunctionComponent = () => {
  const clearAccessToken = useActionDispatcher(clearAccessTokenAction);

  const { pathname } = useLocation();

  return (
    <Menu
      theme="dark"
      selectedKeys={[defaultSelectedKeys[pathname]]}
      defaultOpenKeys={[defaultOpenKeys[pathname]]}
      mode="inline"
    >
      <Menu.Item key="dashboard" icon={<PieChartOutlined />}>
        <Link to={routes.dashboard}>Аналітика</Link>
      </Menu.Item>

      <Menu.Item key="notifications" icon={<NotificationOutlined />}>
        <Link to={routes.notifications}>Сповіщення</Link>
      </Menu.Item>

      <Menu.Item key="orders" icon={<DatabaseOutlined />}>
        <a href={routes.order.list}>Замовлення</a>
      </Menu.Item>

      <Menu.SubMenu key="content" icon={<UnorderedListOutlined />} title="Контент">
        <Menu.Item key="products">
          <a href={routes.product.list}>Продукція</a>
        </Menu.Item>

        <Menu.Item key="categories">
          <a href={routes.category.list}>Категорії</a>
        </Menu.Item>

        <Menu.Item key="packages">
          <Link to={routes.package.list}>Пакування</Link>
        </Menu.Item>
      </Menu.SubMenu>

      <Menu.Item key="clients" icon={<UserOutlined />}>
        <Link to={routes.client.list}>Клієнти</Link>
      </Menu.Item>

      <Menu.Item key="8" icon={<LogoutOutlined />} onClick={clearAccessToken}>
        Вихід
      </Menu.Item>
    </Menu>
  );
};

export default AppMenu;
