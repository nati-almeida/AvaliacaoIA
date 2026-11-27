import { Plus } from "lucide-react";
import { formatBRL, type Product } from "@/lib/menu-data";

export function ProductCard({ product, onAdd }: { product: Product; onAdd: (p: Product) => void }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-card shadow-card transition-transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={product.image} alt={product.name} loading="lazy" width={816} height={816}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold leading-tight">{product.name}</h3>
        <p className="flex-1 text-sm text-muted-foreground">{product.description}</p>
        <div className="mt-2 flex flex-col gap-3">
          <span className="font-display text-xl font-extrabold text-primary">{formatBRL(product.price)}</span>
          <button type="button" onClick={() => onAdd(product)} aria-label={`Adicionar ${product.name} ao carrinho`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-pop transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-95">
            <Plus className="h-4 w-4" aria-hidden /> Adicionar ao carrinho
          </button>
        </div>
      </div>
    </article>
  );
}
