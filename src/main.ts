import { Product } from './models/Product';
import { fetchProducts } from './services/apiService';
import { calculateDiscount } from './utils/discountCalculator';
import { calculateTax } from './utils/taxCalculator';
import { handleError } from './utils/errorHandler';

// Main function to run the application
async function main() {
    try {
        console.log('🛍️  E-Commerce Product Management System');
        console.log('=========================================\n');
        console.log('Fetching products from API...\n');

        // Fetch products from the API
        const productsData = await fetchProducts();
        
        // Create Product instances from the first 5 products
        const products: Product[] = productsData.slice(0, 5).map((data: any) => new Product(data));

        // Display each product with calculations
        products.forEach((product) => {
            product.displayDetails();
            
            const discountAmount = calculateDiscount(product.price, product.discountPercentage);
            const priceAfterDiscount = product.getPriceWithDiscount();
            const taxAmount = calculateTax(priceAfterDiscount, product.category);
            const finalPrice = priceAfterDiscount + taxAmount;

            console.log(`\n💰 Price Breakdown:`);
            console.log(`   Original Price: $${product.price.toFixed(2)}`);
            console.log(`   Discount Amount: -$${discountAmount.toFixed(2)}`);
            console.log(`   Price After Discount: $${priceAfterDiscount.toFixed(2)}`);
            console.log(`   Tax Amount: +$${taxAmount.toFixed(2)}`);
            console.log(`   Final Price: $${finalPrice.toFixed(2)}`);
            console.log('-------------------------------------------');
        });

        console.log(`\n✅ Successfully displayed ${products.length} products!`);
        
    } catch (error) {
        console.error('\n❌ Application Error:');
        handleError(error);
    }
}

// Run the application
main();
