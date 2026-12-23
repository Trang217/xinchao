import { InitializePaymentInfo, UpdatePaymentInfo } from "@/types/payment";
import axios from "axios";


const BASE_URL = typeof window === "undefined"
        ? `${process.env.BACKEND_URL}/api/payment`
        : "/api/backend/payment";

export async function proceedPayment(initalizePaymentData: InitializePaymentInfo) {
    const res = await axios.post(`${BASE_URL}/pay`, initalizePaymentData);
    return res.data;
}

export async function updatePaymentForOrder(updatePaymentData: UpdatePaymentInfo) {
    const res = await axios.put(`${BASE_URL}/update`, updatePaymentData);

    return res.data;
}

export async function getAllPayments() {
    const res = await axios.get(`${BASE_URL}/all`);
    return res.data;
}

export async function getPaymentById(paymentId: number) {
    const res = await axios.get(`${BASE_URL}/${paymentId}`);
    return res.data;
}

export async function initializePayment(paymentData:InitializePaymentInfo){
  const res = await axios.post(`${BASE_URL}/pay`, paymentData);
    return res.data;
}

