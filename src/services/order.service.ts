import { gql } from "@apollo/client";

export const GET_ADMIN_ORDERS = gql`
  query GetAdminOrders($pagination: Pagination, $filter: OrderFilter) {
    orders: allOrders(pagination: $pagination, filter: $filter) {
      id
      status
      totalAmount
      createdAt
      client {
        id
        firstName
        lastName
      }
    }
    meta: allOrdersMeta(filter: $filter) {
      total
    }
  }
`;

export const GET_ORDER_DETAILS = gql`
  query GetOrderDetails($orderId: String!) {
    order(id: $orderId) {
      id
      status
      totalAmount
      shippingAddress
      customerNotes
      createdAt
      updatedAt
      client {
        id
        firstName
        lastName
      }
      items {
        count
        option
        priceAtOrder
        product {
          __typename
          ... on SingleOptionProduct {
            id
            name
            picture
          }
          ... on MultipleOptionsProduct {
            id
            name
            picture
          }
        }
      }
    }
  }
`;

export const UPDATE_ORDER_STATUS = gql`
  mutation UpdateStatus($orderId: String!, $newStatus: OrderStatus!) {
    updateOrderStatus(id: $orderId, status: $newStatus) {
      id
      status
    }
  }
`;
