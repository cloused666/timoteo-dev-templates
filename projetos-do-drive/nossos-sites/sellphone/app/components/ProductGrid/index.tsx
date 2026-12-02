"use client";

import { useRouter } from "next/navigation";
import styles from "./ProductGrid.module.scss";

const products = [
  {
    id: 1,
    name: "iPhone 14 Aquático",
    price: 39.99,
    image: "iphone14-aquatic.jpg",
  },
  {
    id: 2,
    name: "iPhone 14 Couro",
    price: 49.99,
    image: "iphone14-leather.jpg",
  },
  {
    id: 3,
    name: "iPhone 15 Rosa Floral",
    price: 39.99,
    image: "iphone15-pink.jpg",
  },
  {
    id: 4,
    name: "Samsung Phone Force",
    price: 39.99,
    image: "samsung-s23.jpg",
  },
];

export default function ProductGrid() {
  const router = useRouter();

  const handleProductClick = (productId: number) => {
    router.push(`/checkout/${productId}`);
  };

  return (
    <section className={styles.section}>
      <h2>Produtos Mais Vendidos</h2>
      <div className={styles.grid}>
        {products.map((product) => (
          <div
            key={product.id}
            className={styles.product}
            onClick={() => handleProductClick(product.id)}
            style={{ cursor: "pointer" }}
          >
            <img src={product.image || "/placeholder.svg"} alt={product.name} />
            <h3>{product.name}</h3>
            <p className={styles.price}>R${product.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
