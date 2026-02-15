// Product Types
export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    images: string[];
    category: string;
    subcategory?: string;
    sku: string;
    stock: number;
    isActive: boolean;
    variants?: ProductVariant[];
    attributes?: Record<string, string>;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductVariant {
    id: string;
    name: string;
    sku: string;
    price: number;
    stock: number;
    attributes: Record<string, string>;
}

export interface ProductCategory {
    id: string;
    name: string;
    slug: string;
    description?: string;
    image?: string;
    parentId?: string;
    isActive: boolean;
}

export type ProductStatus = 'active' | 'draft' | 'archived';
