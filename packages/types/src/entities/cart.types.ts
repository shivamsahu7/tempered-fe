// Cart Types
export interface Cart {
    id: string;
    userId?: string;
    items: CartItem[];
    subtotal: number;
    total: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface CartItem {
    id: string;
    productId: string;
    productName: string;
    variantId?: string;
    variantName?: string;
    sku: string;
    quantity: number;
    price: number;
    image?: string;
    maxQuantity: number;
}

export interface AddToCartPayload {
    productId: string;
    variantId?: string;
    quantity: number;
}

export interface UpdateCartItemPayload {
    itemId: string;
    quantity: number;
}
