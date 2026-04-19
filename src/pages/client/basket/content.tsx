import { ApolloError } from "@apollo/client";
import React from "react";
import AppContent from "../../../layout/AppContent";
import ServerErrorMessage from "../../../components/common/messages/ServerErrorMessage";
import { is404 } from "../../../utils/http";
import NotFoundMessage from "../../../components/common/messages/NotFoundMessage";
import { Basket } from "../../../entities/Basket";
import BasketTable from "../../../components/basket/table";

interface Props {
  basket?: Basket;
  loading: boolean;
  error?: ApolloError;
}

const Content: React.FC<Props> = ({ basket, loading, error }) => (
  <AppContent>
    {error && !is404(error as ApolloError) && <ServerErrorMessage />}
    {error && is404(error as ApolloError) && <NotFoundMessage />}
    {!error && <BasketTable basket={basket} loading={loading} />}
  </AppContent>
);

export default Content;
