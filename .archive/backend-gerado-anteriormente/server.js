import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const PORT = Number(process.env.PORT ?? 3001);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

const products = [
  { id: "x-burger", name: "X-Burger", description: "Pão com gergelim, hambúrguer artesanal de 150g e cheddar derretido.", category: "Lanches", price: 22.9 },
  { id: "x-bacon", name: "X-Bacon", description: "Hambúrguer suculento, cheddar e tiras crocantes de bacon.", category: "Lanches", price: 27.9 },
  { id: "x-salada", name: "X-Salada", description: "Hambúrguer, queijo, alface, tomate e cebola roxa frescos.", category: "Lanches", price: 24.9 },
  { id: "refrigerante", name: "Refrigerante lata", description: "Lata de 350ml bem gelada. Diversos sabores.", category: "Bebidas", price: 6 },
  { id: "suco", name: "Suco natural", description: "Suco de laranja espremido na hora, 400ml.", category: "Bebidas", price: 9 },
  { id: "milkshake", name: "Milkshake de baunilha", description: "Cremoso, com chantilly e cereja, 400ml.", category: "Bebidas", price: 16.9 },
  { id: "brownie", name: "Brownie de chocolate", description: "Brownie úmido com pedaços de chocolate meio amargo.", category: "Sobremesas", price: 12 },
  { id: "churros", name: "Churros", description: "Porção com açúcar e canela, acompanha calda de chocolate.", category: "Sobremesas", price: 14 }
];

await mkdir(DATA_DIR, { recursive: true });

async function readOrders() {
  try {
    return JSON.parse(await readFile(ORDERS_FILE, "utf8"));
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

async function writeOrders(orders) {
  await writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2), "utf8");
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS"
  });
  response.end(JSON.stringify(payload));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host ?? "localhost"}`);

  if (request.method === "OPTIONS") {
    sendJson(response, 204, {});
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/health") {
    sendJson(response, 200, { status: "ok" });
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/products") {
    sendJson(response, 200, { products });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/orders") {
    try {
      const body = await readJson(request);
      if (!Array.isArray(body.items) || body.items.length === 0) {
        sendJson(response, 400, { error: "O pedido precisa conter pelo menos um item." });
        return;
      }

      const items = body.items.map((item) => {
        const product = products.find((candidate) => candidate.id === item.productId);
        const quantity = Number(item.quantity);
        if (!product || !Number.isInteger(quantity) || quantity < 1) {
          throw new Error("Item ou quantidade invalida.");
        }
        return { productId: product.id, name: product.name, unitPrice: product.price, quantity, subtotal: Math.round(product.price * quantity * 100) / 100 };
      });

      const total = Math.round(items.reduce((sum, item) => sum + item.subtotal, 0) * 100) / 100;
      const order = {
        id: `PED-${Date.now().toString(36).toUpperCase()}`,
        status: "confirmado",
        items,
        total,
        createdAt: new Date().toISOString()
      };
      const orders = await readOrders();
      orders.push(order);
      await writeOrders(orders);
      sendJson(response, 201, { order });
    } catch (error) {
      sendJson(response, 400, { error: error instanceof Error ? error.message : "Pedido invalido." });
    }
    return;
  }

  sendJson(response, 404, { error: "Rota nao encontrada." });
});

server.listen(PORT, () => {
  console.log(`Brasa Burger API ouvindo em http://localhost:${PORT}`);
});
