export const routes = {
  dashboard: "/dashboard",
  product: {
    list: "/product",
    create: "/product/create",
    edit: "/product/:id",
    warehouse: "/warehouse/product/:id",
  },
  category: {
    list: "/category",
    create: "/category/create",
    edit: "/category/:id",
    products: "/product?category=:id",
  },
  client: {
    list: "/client",
    activity: "/client/:id/activity",
    basket: "/client/:id/basket",
    order: "/order?client=:id",
  },
  order: {
    list: "/order",
  },
  auth: {
    login: "/login",
  },
  package: {
    list: "/package",
    create: "/package/create",
    edit: "/package/:id",
    warehouse: "/warehouse/package/:id",
  },
  links: "/links",
  notifications: "/notification",
};
