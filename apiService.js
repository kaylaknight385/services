"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchAllProducts = fetchAllProducts;
exports.fetchProductById = fetchProductById;
exports.fetchProductsByCategory = fetchProductsByCategory;
exports.searchProducts = searchProducts;
const errorHandler_1 = require("../utils/errorHandler");
const BASE_URL = 'https://dummyjson.com';
/**
 * Fetch all products from the API
 * @returns Promise with array of product data
 */
async function fetchAllProducts() {
    try {
        const response = await fetch(`${BASE_URL}/products`);
        if (!response.ok) {
            throw new errorHandler_1.ApiError(`Failed to fetch products: ${response.statusText}`, response.status);
        }
        const data = await response.json();
        return data.products || [];
    }
    catch (error) {
        if (error instanceof errorHandler_1.ApiError) {
            throw error;
        }
        throw new errorHandler_1.ApiError('Network error: Unable to fetch products');
    }
}
/**
 * Fetch a single product by ID
 * @param id - The product ID
 * @returns Promise with product data
 */
async function fetchProductById(id) {
    try {
        const response = await fetch(`${BASE_URL}/products/${id}`);
        if (!response.ok) {
            throw new errorHandler_1.ApiError(`Failed to fetch product ${id}: ${response.statusText}`, response.status);
        }
        return await response.json();
    }
    catch (error) {
        if (error instanceof errorHandler_1.ApiError) {
            throw error;
        }
        throw new errorHandler_1.ApiError(`Network error: Unable to fetch product ${id}`);
    }
}
/**
 * Fetch products by category
 * @param category - The category name
 * @returns Promise with array of product data
 */
async function fetchProductsByCategory(category) {
    try {
        const response = await fetch(`${BASE_URL}/products/category/${category}`);
        if (!response.ok) {
            throw new errorHandler_1.ApiError(`Failed to fetch products in category ${category}: ${response.statusText}`, response.status);
        }
        const data = await response.json();
        return data.products || [];
    }
    catch (error) {
        if (error instanceof errorHandler_1.ApiError) {
            throw error;
        }
        throw new errorHandler_1.ApiError(`Network error: Unable to fetch products in category ${category}`);
    }
}
/**
 * Search products by query
 * @param query - The search query
 * @returns Promise with array of product data
 */
async function searchProducts(query) {
    try {
        const response = await fetch(`${BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
        if (!response.ok) {
            throw new errorHandler_1.ApiError(`Failed to search products: ${response.statusText}`, response.status);
        }
        const data = await response.json();
        return data.products || [];
    }
    catch (error) {
        if (error instanceof errorHandler_1.ApiError) {
            throw error;
        }
        throw new errorHandler_1.ApiError('Network error: Unable to search products');
    }
}
//# sourceMappingURL=apiService.js.map