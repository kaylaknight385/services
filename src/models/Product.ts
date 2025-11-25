// Product class to represent product data from the API
export class Product {
    id: number;
    title: string;
    description: string;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string;
    category: string;
    thumbnail: string;

    constructor(data: any) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.price = data.price;
        this.discountPercentage = data.discountPercentage;
        this.rating = data.rating;
        this.stock = data.stock;
        this.brand = data.brand;
        this.category = data.category;
        this.thumbnail = data.thumbnail;
    }

    // Display product details
    displayDetails(): void {
        console.log(`\n--- ${this.title} ---`);
        console.log(`ID: ${this.id}`);
        console.log(`Brand: ${this.brand}`);
        console.log(`Category: ${this.category}`);
        console.log(`Description: ${this.description}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
        console.log(`Discount: ${this.discountPercentage}%`);
        console.log(`Rating: ${this.rating}/5`);
        console.log(`Stock: ${this.stock} units`);
    }

    // Calculate price after discount
    getPriceWithDiscount(): number {
        const discountAmount = (this.price * this.discountPercentage) / 100;
        return this.price - discountAmount;
    }
}
