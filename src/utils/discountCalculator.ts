// Calculate the discount amount in dollars
export function calculateDiscount(price: number, discountPercentage: number): number {
    return (price * discountPercentage) / 100;
}
