import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { formatBRL } from "@/lib/menu-data";
import { subtotal, cartTotal, type CartItem } from "@/lib/cart";

interface Props {
  items: CartItem[];
  onChange: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onConfirm: () => void;
}

const iconBtn = "inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-90";

export function CartPanel({ items, onChange, onRemove, onConfirm }: Props) {
  return (
    <div className="flex h-full flex-col">
      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-10 text-center text-muted-foreground">
          <ShoppingBag className="h-10 w-10" aria-hidden />
          <p>Seu carrinho está vazio.<br />Adicione algo gostoso!</p>
        </div>
      ) : (
        <ul className="flex-1 space-y-3 overflow-y-auto pr-1">
          {items.map((i) => (
            <li key={i.product.id} className="flex gap-3 rounded-xl bg-card p-3 shadow-card">
              <img src={i.product.image} alt="" className="h-16 w-16 rounded-lg object-cover" />
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold leading-tight">{i.product.name}</p>
                  <button type="button" onClick={() => onRemove(i.product.id)} aria-label={`Remover ${i.product.name}`}
                    className="rounded-md p-1 text-muted-foreground hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">{formatBRL(i.product.price)} cada</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button type="button" className={iconBtn} onClick={() => onChange(i.product.id, -1)} aria-label={`Diminuir quantidade de ${i.product.name}`}><Minus className="h-4 w-4" /></button>
                    <span className="w-6 text-center font-semibold" aria-live="polite">{i.quantity}</span>
                    <button type="button" className={iconBtn} onClick={() => onChange(i.product.id, 1)} aria-label={`Aumentar quantidade de ${i.product.name}`}><Plus className="h-4 w-4" /></button>
                  </div>
                  <span className="font-semibold">{formatBRL(subtotal(i))}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 space-y-3 border-t border-border pt-4">
        <div className="flex items-baseline justify-between">
          <span className="text-muted-foreground">Total</span>
          <span className="font-display text-2xl font-extrabold text-primary">{formatBRL(cartTotal(items))}</span>
        </div>
        <button type="button" onClick={onConfirm}
          className="min-h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground shadow-pop transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:scale-[0.98]">
          Confirmar pedido
        </button>
      </div>
    </div>
  );
}
