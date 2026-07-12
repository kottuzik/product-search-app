
export type Product = {
    id: number;
    title: string;
    category: string;
    description: string;
    price: number;
    brand?: string;
    stock: number;
    rating?: number;
}

export type ProductsResponse = {
    products: Product[];
    total: number;
    skip: number;
    limit: number;
}
