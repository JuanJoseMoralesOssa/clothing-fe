import { api } from '@/shared/services/api';

export interface Product {
  id: number;
  name: string;
  description: string | null;
  base_price: number;
  category: string | null;
  primary_image_url: string | null;
  has_stock: boolean;
}

export interface Variant {
  id: number;
  product_id: number;
  sku: string;
  size: string;
  color: string;
  price_override: number | null;
  stock: number;
  is_active: boolean;
  version: number;
}

export interface ProductImage {
  id: number;
  product_id: number;
  url: string;
  alt_text: string | null;
  is_primary: boolean;
  sort_order: number;
}

export interface ProductDetail extends Omit<Product, 'primary_image_url' | 'has_stock'> {
  created_at: string;
  updated_at: string | null;
  variants: Variant[];
  images: ProductImage[];
  available_sizes: string[];
  available_colors: string[];
}

export const catalogService = {
  getProducts: async (params?: {
    skip?: number;
    limit?: number;
    category?: string;
  }): Promise<Product[]> => {
    const response = await api.get<Product[]>('/catalog/products', { params });
    return response.data;
  },

  getProductDetail: async (productId: number): Promise<ProductDetail> => {
    const response = await api.get<ProductDetail>(`/catalog/products/${productId}`);
    return response.data;
  },
};
