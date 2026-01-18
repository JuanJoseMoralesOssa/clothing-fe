import { useQuery } from '@tanstack/react-query';
import { catalogService } from '../services/catalogService';

export const useProducts = (params?: {
  skip?: number;
  limit?: number;
  category?: string;
}) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => catalogService.getProducts(params),
  });
};

export const useProductDetail = (productId: number) => {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: () => catalogService.getProductDetail(productId),
    enabled: !!productId,
  });
};
