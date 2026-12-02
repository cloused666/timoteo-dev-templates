"use client";

import { useRouter } from "next/navigation";
import styles from "./styles.module.scss";
import { products } from "../../lib/data/products";

export default function ProductGrid() {
  const router = useRouter();

  const handleBuyClick = (productId: number) => {
    router.push(`/checkout/${productId}`);
  };

  return (
    <div className={styles.product_grid}>
      {products.map((product) => (
        <div key={product.id} className={styles.product_grid__item}>
          <img
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            className={styles.product_grid__image}
          />
          <h3 className={styles.product_grid__name}>{product.name}</h3>
          <p className={styles.product_grid__price}>
            R${product.price.toFixed(2)}
          </p>
          <button
            className={styles.product_grid__button}
            onClick={() => handleBuyClick(product.id)}
          >
            Comprar
          </button>
        </div>
      ))}
    </div>
  );
}
