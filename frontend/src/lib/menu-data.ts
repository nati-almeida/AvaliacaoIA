import xBurger from "@/assets/x-burger.jpg";
import xBacon from "@/assets/x-bacon.jpg";
import xSalada from "@/assets/x-salada.jpg";
import refri from "@/assets/refrigerante.jpg";
import suco from "@/assets/suco.jpg";
import milkshake from "@/assets/milkshake.jpg";
import brownie from "@/assets/brownie.jpg";
import churros from "@/assets/churros.jpg";

export type Category = "Lanches" | "Bebidas" | "Sobremesas";
export const CATEGORIES: Category[] = ["Lanches", "Bebidas", "Sobremesas"];

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  image: string;
}

export const PRODUCTS: Product[] = [
  { id: "x-burger", name: "X-Burger", description: "Pão com gergelim, hambúrguer artesanal de 150g e cheddar derretido.", category: "Lanches", price: 22.9, image: xBurger },
  { id: "x-bacon", name: "X-Bacon", description: "Hambúrguer suculento, cheddar e tiras crocantes de bacon.", category: "Lanches", price: 27.9, image: xBacon },
  { id: "x-salada", name: "X-Salada", description: "Hambúrguer, queijo, alface, tomate e cebola roxa frescos.", category: "Lanches", price: 24.9, image: xSalada },
  { id: "refrigerante", name: "Refrigerante lata", description: "Lata de 350ml bem gelada. Diversos sabores.", category: "Bebidas", price: 6, image: refri },
  { id: "suco", name: "Suco natural", description: "Suco de laranja espremido na hora, 400ml.", category: "Bebidas", price: 9, image: suco },
  { id: "milkshake", name: "Milkshake de baunilha", description: "Cremoso, com chantilly e cereja, 400ml.", category: "Bebidas", price: 16.9, image: milkshake },
  { id: "brownie", name: "Brownie de chocolate", description: "Brownie úmido com pedaços de chocolate meio amargo.", category: "Sobremesas", price: 12, image: brownie },
  { id: "churros", name: "Churros", description: "Porção com açúcar e canela, acompanha calda de chocolate.", category: "Sobremesas", price: 14, image: churros },
];

export const formatBRL = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
