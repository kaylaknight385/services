import { ApiError } from '../utils/errorHandler';

const API_BASE_URL = 'https://dummyjson.com';

// Fetch all products from the API
export async function fetchProducts(): Promise<any> {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        
        if (!response.ok) {
            throw new ApiError(
                `Failed to fetch products: ${response.statusText}`,
                response.status
            );
        }

        const data = await response.json();
        return data.products;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        throw new ApiError('Network error occurred while fetching products');
    }
}

// Fetch a single product by ID
export async function fetchProductById(id: number): Promise<any> {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        
        if (!response.ok) {
            throw new ApiError(
                `Failed to fetch product: ${response.statusText}`,
                response.status
            );
        }

        return await response.json();
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        throw new ApiError('Network error occurred while fetching product');
    }
}
