export interface CartItemDisplay {
  id: number;
  name: string;
  description: string;
  unitPrice: string;
  quantity: number;
  subtotal: string;
  imageUrl?: string;
}

export interface OrderSummaryDisplay {
  subtotal: string;
  deliveryFee: string;
  total: string;
}
