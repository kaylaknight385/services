/**
 * Fetch all products from the API
 * @returns Promise with array of product data
 */
export declare function fetchAllProducts(): Promise<any[]>;
/**
 * Fetch a single product by ID
 * @param id - The product ID
 * @returns Promise with product data
 */
export declare function fetchProductById(id: number): Promise<any>;
/**
 * Fetch products by category
 * @param category - The category name
 * @returns Promise with array of product data
 */
export declare function fetchProductsByCategory(category: string): Promise<any[]>;
/**
 * Search products by query
 * @param query - The search query
 * @returns Promise with array of product data
 */
export declare function searchProducts(query: string): Promise<any[]>;
//# sourceMappingURL=apiService.d.ts.map