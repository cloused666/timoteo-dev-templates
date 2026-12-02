"use client";

import { useState } from "react";
import styles from "./styles.module.scss";
import BuyButton from "../BuyButton";
import type { Product, Variant } from "../types/product";

interface ProductInfoProps {
  product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{product.name}</h1>
      <div className={styles.price}>R${product.price.toFixed(2)}</div>

      <div className={styles.variants}>
        {product.variants.map((variant) => (
          <button
            key={variant.id}
            className={`${styles.variantButton} ${
              selectedVariant?.id === variant.id ? styles.selected : ""
            }`}
            onClick={() => setSelectedVariant(variant)}
          >
            {variant.name}
          </button>
        ))}
      </div>

      <BuyButton
        isEnabled={selectedVariant !== null}
        variant={selectedVariant}
        productName={product.name}
      />
    </div>
  );
}
