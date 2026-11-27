# Brasa Burger API

API local construída apenas com módulos nativos do Node.js.

## Executar

```sh
npm run dev
```

A API fica disponível em `http://localhost:3001`.

## Endpoints

- `GET /api/health`
- `GET /api/products`
- `POST /api/orders`

Os pedidos são armazenados em `data/orders.json`. Não há banco externo, autenticação ou pagamento.
