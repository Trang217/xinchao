import { initializePayment } from "@/services/payment";
import { InitializePaymentInfo } from "@/types/payment";
import { useMutation } from "@tanstack/react-query";

export function  usePayment(){
    const { mutate: initializePay , data, isPending, isSuccess} = useMutation({
        mutationFn: (paymentData:InitializePaymentInfo)=> initializePayment(paymentData)
    });

    const clientSecret = data?.data;

    return { initializePay, clientSecret, isPending, isSuccess };

} 