import React from "react";
import { Switch, Route, Redirect } from "react-router-dom";
import Layout from "../layout/AppLayout";
import Dashboard from "../pages/dashboard";
import ProductList from "../pages/product/list";
import { routes } from "./routes";
import ClientList from "../pages/client/list";
import ClientActivities from "../pages/client/activity";
import CreateProduct from "../pages/product/create";
import ProductEdit from "../pages/product/edit";
import CategoryList from "../pages/category/list";
import CreateCategory from "../pages/category/create";
import EditCategory from "../pages/category/edit";
import OrderList from "../pages/order/list";
import PackageList from "../pages/package/list";
import CreatePackage from "../pages/package/create";
import EditPackage from "../pages/package/edit";
import Notification from "../pages/notification";
import ClientBasket from "../pages/client/basket";
import ProductWarehouse from "../pages/warehouse/product";
import PackageWarehouse from "../pages/warehouse/package";

const AdminRouter: React.FC = () => (
  <Layout>
    <Switch>
      <Route path={routes.dashboard} exact>
        <Dashboard />
      </Route>

      <Route path={routes.product.list} exact>
        <ProductList />
      </Route>

      <Route path={routes.product.create} exact>
        <CreateProduct />
      </Route>

      <Route path={routes.product.edit} exact>
        <ProductEdit />
      </Route>

      <Route path={routes.client.list} exact>
        <ClientList />
      </Route>

      <Route path={routes.client.activity} exact>
        <ClientActivities />
      </Route>

      <Route path={routes.client.basket} exact>
        <ClientBasket />
      </Route>

      <Route path={routes.product.warehouse} exact>
        <ProductWarehouse />
      </Route>

      <Route path={routes.package.warehouse} exact>
        <PackageWarehouse />
      </Route>

      <Route path={routes.category.list} exact>
        <CategoryList />
      </Route>

      <Route path={routes.category.create} exact>
        <CreateCategory />
      </Route>

      <Route path={routes.category.edit} exact>
        <EditCategory />
      </Route>

      <Route path={routes.order.list} exact>
        <OrderList />
      </Route>

      <Route path={routes.package.list} exact>
        <PackageList />
      </Route>

      <Route path={routes.package.create} exact>
        <CreatePackage />
      </Route>

      <Route path={routes.package.edit} exact>
        <EditPackage />
      </Route>

      <Route path={routes.notifications} exact>
        <Notification />
      </Route>

      <Redirect to={routes.dashboard} />
    </Switch>
  </Layout>
);

export default AdminRouter;
