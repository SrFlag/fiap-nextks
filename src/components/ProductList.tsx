import { ProductCard } from "./ProductCard";

// Define a interface do produto
export interface Product {
    id: number;
    title: string;
    price: number;
}

// Função para buscar os produtos da API
async function getProducts(): Promise<{ products: Product[] }> {
    // A chamada fetch é feita no servidor.
    // Usamos a URL absoluta quando no servidor.
    // Note que a variável de ambiente 'baseUrl' não está sendo usada,
    // mas o caminho 'http://localhost:3000/api/products' foi mantido.

    const res = await fetch('http://localhost:3000/api/products', {
        // Cache: 'no-store' // Use para garantir dados sempre fresco (SSR)
        next: { revalidate: 60 } // Use para revalidar a cada 60s (ISR)
    });

    if (!res.ok) {
        // É importante registrar o erro para depuração
        console.error('Falha ao buscar produtos:', res.status, res.statusText);
        throw new Error('Failed to fetch products');
    }

    // O retorno esperado da API deve ser a lista de produtos diretamente,
    // mas estamos seguindo o seu retorno tipado de `{ products: Product[] }`.
    const data = await res.json();
    return {
        products: data.products || data, // Tenta obter de `data.products` ou usa `data` diretamente
    };

}

export const ProductsList = async () => {
    const { products } = await getProducts();

    // Funções placeholder para corrigir o erro de TypeScript.
    // Como este é um Server Component, a lógica real de interatividade
    // (edição/exclusão) deve estar em componentes filhos (Client Components)
    // ou ser tratada com formulários e Server Actions.
    const handleEdit = (product: Product) => {
        console.log(`Função de Edição chamada para: ${product.title}`);
        // Se este fosse um Client Component, a lógica de estado estaria aqui.
    };

    const handleDelete = (id: number) => {
        console.log(`Função de Exclusão chamada para o ID: ${id}`);
        // Se este fosse um Client Component, a lógica de estado estaria aqui.
    };


    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    // ** AS PROPS OBRIGATÓRIAS FORAM ADICIONADAS AQUI **
                    onEdit={() => handleEdit(product)}
                    onDelete={() => handleDelete(product.id)}
                />
            ))}
        </div>
    );
};