// Calculate tax amount based on product category
export function calculateTax(price: number, category: string): number {
    // Groceries are taxed at 3%, everything else at 4.75%
    const taxRate = category.toLowerCase() === 'groceries' ? 0.03 : 0.0475;
    return price * taxRate;
}
