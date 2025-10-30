
import { ProductCard } from "./ProductCard";


export interface Product{
    id: number;
    title: string;
    price: number;
}

async function getProducts(): Promise<{ products: Product[]}>{
    //A chamada fetch é feita no servidor
    //Usamos a URL absoluta quando no servidor.
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    const res = await fetch('http://localhost:3000/api/products', {
        //Cache: 'no-store' // Use para garantir dados sempre fresco  (SSR)
        next: { revalidate: 60} //Use para revalidadar a cada 60s (ISR)
    });

    if (!res.ok){
        throw new Error('Failed to fecth products');
    }

    return{
        products: await res.json(),
    };
    
}

export const ProductsList = async () => {
    const { products } = await getProducts();

    return(
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};