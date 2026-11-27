import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ShoppingCart, Flame, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ProductCard } from "@/components/menu/ProductCard";
import { CartPanel } from "@/components/menu/CartPanel";
import { CATEGORIES, PRODUCTS, formatBRL, type Category, type Product } from "@/lib/menu-data";
import { addItem, changeQty, removeItem, cartCount, cartTotal, subtotal, type CartItem } from "@/lib/cart";
import { createOrder, fetchProducts } from "@/lib/api";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brasa Burger — Cardápio Digital" },
      { name: "description", content: "Veja lanches, bebidas e sobremesas da Brasa Burger e monte seu pedido em poucos cliques." },
      { property: "og:title", content: "Brasa Burger — Cardápio Digital" },
      { property: "og:description", content: "Seu lanche favorito, a poucos cliques de distância." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STORAGE_KEY = "brasa-cart";

function Index() {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [confirmed, setConfirmed] = useState<CartItem[] | null>(null);
  const [bump, setBump] = useState(0);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [catalog, setCatalog] = useState<Product[]>(PRODUCTS);

  useEffect(() => {
    fetchProducts()
      .then((apiProducts) => {
        setCatalog(apiProducts.map((apiProduct) => {
          const localProduct = PRODUCTS.find((product) => product.id === apiProduct.id);
          return localProduct ? { ...localProduct, ...apiProduct } : localProduct ?? (apiProduct as Product);
        }));
      })
      .catch(() => {
        setCatalog(PRODUCTS);
      });
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { id: string; quantity: number }[];
        setItems(saved.flatMap((s) => {
          const product = PRODUCTS.find((p) => p.id === s.id);
          return product ? [{ product, quantity: s.quantity }] : [];
        }));
      }
    } catch { /* ignora */ }
    setCartLoaded(true);
  }, []);
  useEffect(() => {
    if (cartLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items.map((i) => ({ id: i.product.id, quantity: i.quantity }))));
    }
  }, [cartLoaded, items]);

  const visible = useMemo(() => (filter === "Todos" ? catalog : catalog.filter((p) => p.category === filter)), [catalog, filter]);
  const count = cartCount(items);

  const handleAdd = (p: Product) => {
    setItems((c) => addItem(c, p));
    setBump((b) => b + 1);
    toast.success(`${p.name} adicionado ao carrinho`);
  };
  const handleConfirm = async () => {
    if (items.length === 0) {
      toast.error("Seu carrinho está vazio. Adicione pelo menos um produto para confirmar o pedido.");
      return;
    }
    const snapshot = items.map((item) => ({ ...item }));
    try {
      await createOrder(snapshot);
      setConfirmed(snapshot);
      setCartOpen(false);
      setItems([]);
      toast.success("Pedido confirmado pela API.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível confirmar o pedido.");
    }
  };

  const cartProps = { items, onChange: (id: string, d: number) => setItems((c) => changeQty(c, id, d)), onRemove: (id: string) => setItems((c) => removeItem(c, id)), onConfirm: handleConfirm };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          <a href="/" className="flex items-center gap-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Flame className="h-6 w-6" aria-hidden /></span>
            <span className="font-display text-xl font-extrabold tracking-tight">Brasa Burger</span>
          </a>
          <button type="button" onClick={() => setCartOpen(true)} aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-ink-foreground transition hover:brightness-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:hidden">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && <span key={bump} className="animate-bump absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-accent-foreground">{count}</span>}
          </button>
          <button type="button" onClick={() => setCartOpen(true)}
            aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
            className="hidden min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium transition hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:flex">
            <ShoppingCart className="h-5 w-5" />
            <span key={bump} className="animate-bump flex h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-accent-foreground">{count}</span>
          </button>
        </div>
      </header>

      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Cardápio</p>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] md:text-6xl">Seu lanche favorito, a poucos cliques de distância</h1>
        </div>
      </section>

      <main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div role="group" aria-label="Filtrar por categoria" className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4">
            {(["Todos", ...CATEGORIES] as const).map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
                className={`min-h-11 shrink-0 rounded-full border px-5 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${filter === c ? "border-primary bg-primary text-primary-foreground shadow-pop" : "border-border bg-card text-foreground hover:bg-secondary"}`}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((p) => <ProductCard key={p.id} product={p} onAdd={handleAdd} />)}
          </div>
        </div>

        <aside className="hidden lg:block" aria-label="Carrinho">
          <div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col rounded-2xl bg-secondary p-5">
            <h2 className="mb-4 text-2xl font-extrabold">Seu pedido</h2>
            <CartPanel {...cartProps} />
          </div>
        </aside>
      </main>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="flex w-full flex-col bg-secondary sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="font-display text-2xl">Seu pedido</SheetTitle>
            <SheetDescription>Revise os itens antes de confirmar.</SheetDescription>
          </SheetHeader>
          <div className="min-h-0 flex-1"><CartPanel {...cartProps} /></div>
        </SheetContent>
      </Sheet>

      <Dialog open={confirmed !== null} onOpenChange={(o) => !o && setConfirmed(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
          <DialogHeader className="items-center text-center">
            <CheckCircle2 className="h-14 w-14 text-primary" aria-hidden />
            <DialogTitle className="font-display text-2xl">Pedido realizado com sucesso!</DialogTitle>
            <DialogDescription>Esta é uma simulação de compra.</DialogDescription>
          </DialogHeader>
          {confirmed && (
            <div className="space-y-2">
              <ul className="divide-y divide-border">
                {confirmed.map((i) => (
                  <li key={i.product.id} className="flex justify-between gap-2 py-2 text-sm">
                    <span>{i.quantity}× {i.product.name}</span>
                    <span className="font-semibold">{formatBRL(subtotal(i))}</span>
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline justify-between border-t border-border pt-3">
                <span className="text-muted-foreground">Total</span>
                <span className="font-display text-2xl font-extrabold text-primary">{formatBRL(cartTotal(confirmed))}</span>
              </div>
            </div>
          )}
          <button type="button" onClick={() => setConfirmed(null)}
            className="min-h-12 w-full rounded-full bg-ink font-semibold text-ink-foreground transition hover:brightness-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
            Voltar ao cardápio
          </button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
