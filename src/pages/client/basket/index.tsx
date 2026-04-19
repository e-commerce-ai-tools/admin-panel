import React from "react";
import useTitle from "../../../hooks/useTitle";
import useIdParam from "../../../hooks/useIdParam";
import { useClient } from "../../../graphql/requests/client/one.query";
import { Client } from "../../../entities/Client";
import Header from "./header";
import Content from "./content";
import { useBasket } from "../../../graphql/requests/basket/one.query";
import { Basket } from "../../../entities/Basket";

const ClientBasket: React.FC = () => {
  useTitle("Корзина");

  const id = useIdParam();
  const clientQuery = useClient(id);
  const basketQuery = useBasket(id);

  const loading = clientQuery.loading || basketQuery.loading;
  const error = clientQuery.error || basketQuery.error;

  const client = clientQuery.data && Client.of(clientQuery.data.client);
  const basket = basketQuery.data && Basket.of(basketQuery.data.basket);

  return (
    <>
      <Header client={client} />
      <Content basket={basket} loading={loading} error={error} />
    </>
  );
};

export default ClientBasket;
