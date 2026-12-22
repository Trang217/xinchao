import { OrderInfo } from "@/types/order";
import axios from "axios";

const BASE_URL = typeof window === "undefined"
        ? `${process.env.BACKEND_URL}/api/orders`
        : "/api/backend/orders";

export async function getAllOrders(orderStatus?: string, page = 0, size = 100) {
  const res = await axios.get(`${BASE_URL}/all`, {
    params: {
    orderStatus: orderStatus || null,
    page: page,
    size:size }
  });
  return res.data;
}

export async function getOrderById(orderId: number) {
    const res = await axios.get(`${BASE_URL}/${orderId}`);
    return res.data;
}

export async function getOrdersOfUser() {
    const res = await axios.get(`${BASE_URL}/me`);
    return res.data;
}

export async function getOrderItemById(orderItemId:number) {
    const res = await axios.get(`${BASE_URL}/order-item/${orderItemId}`);
    return res.data;
}

export async function countUniqueCustomers() {
    const res = await axios.get(`${BASE_URL}/unique-customers`);
    return res.data;
}

export async function placeOrder() {
    const res = await axios.post(`${BASE_URL}/checkout`, {});
    return res.data;
}

export async function updateStatus(orderData:OrderInfo) {
    const res = await axios.put(`${BASE_URL}/update`, orderData);
    return res.data;
}

//   export async function initialDelivery(body) {
//     const res = await axios.post(`${this.BASE_URL}/initial-delivery`, body);
//     return res.data;
//   }

