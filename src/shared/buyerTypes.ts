// Types de l'espace « Mes achats » acheteur sans compte (EXF-411).

export interface BuyerOrderItem {
  productTitle: string;
  variantLabel: string | null;
  quantity: number;
  unitPrice: number;
  itemStatus: string;
  shopName: string | null;
}

export interface BuyerOrder {
  id: string;
  orderNumber: string;
  createdAt: string;
  paymentStatus: string;
  paymentMode: string;
  paymentMethod: string;
  subtotal: number;
  deliveryTotal: number;
  vatAmount: number;
  discountAmount: number;
  promoCode: string | null;
  grandTotal: number;
  paidAmount: number;
  balanceDue: number;
  hasCustomOffer: boolean;
  expiresAt: string | null;
  trackingToken: string;
  quoteThreadToken: string | null;
  vendors: Array<{ name: string; slug: string }>;
  items: BuyerOrderItem[];
}

export interface BuyerVendor {
  shopName: string;
  shopSlug: string;
  city: string | null;
  ordersCount: number;
  spentTTC: number;
  lastAt: string;
}

export interface BuyerOverview {
  email: string;
  stats: {
    totalOrders: number;
    paidCount: number;
    totalSpentTTC: number;
    vendorsCount: number;
  };
  orders: BuyerOrder[];
  vendors: BuyerVendor[];
}
