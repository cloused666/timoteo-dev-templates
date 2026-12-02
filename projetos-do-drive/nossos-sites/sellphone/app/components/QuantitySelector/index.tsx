"use client";

import { useState } from "react";
import styles from "./styles.module.scss";

interface QuantitySelectorProps {
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
}

export default function QuantitySelector({
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(1);

  const handleDecrease = () => {
    if (quantity > min) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onChange(newQuantity);
    }
  };

  const handleIncrease = () => {
    if (quantity < max) {
      const newQuantity = quantity + 1;
      setQuantity(newQuantity);
      onChange(newQuantity);
    }
  };

  return (
    <div className={styles.quantity_selector}>
      <button
        className={styles.quantity_selector__button}
        onClick={handleDecrease}
      >
        -
      </button>
      <span className={styles.quantity_selector__value}>{quantity}</span>
      <button
        className={styles.quantity_selector__button}
        onClick={handleIncrease}
      >
        +
      </button>
    </div>
  );
}
