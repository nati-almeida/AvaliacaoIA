export const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

export interface ApiProduct {
  id: string;
  name: string;
  description: string;
  category: "Lanches" | "Bebidas" | "Sobremesas";
  price: number;
}

export async function fetchProducts(): Promise<ApiProduct[]> {
  const response = await fetch(`${API_URL}/api/products`);
  if (!response.ok) throw new Error("Não foi possível carregar o cardápio.");
  const data = (await response.json()) as { products: ApiProduct[] };
  return data.products;
}

export async function createOrder(items: { product: { id: string }; quantity: number }[]) {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    })
  });
  const data = (await response.json()) as { order?: unknown; error?: string };
  if (!response.ok) throw new Error(data.error ?? "Não foi possível confirmar o pedido.");
  return data.order;
}
