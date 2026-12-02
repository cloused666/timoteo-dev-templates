"use client";

import { useState } from "react";
import styles from "./styles.module.scss";
import type { Variant } from "../types/product";
import QuantitySelector from "../QuantitySelector";

interface BuyButtonProps {
  isEnabled: boolean;
  variant: Variant | null;
  productName: string;
}

export default function BuyButton({
  isEnabled,
  variant,
  productName,
}: BuyButtonProps) {
  const [quantity, setQuantity] = useState(1);

  const handleBuy = () => {
    if (variant) {
      const message = encodeURIComponent(
        `Ola, eu gostaria de comprar ${quantity} capinha${
          quantity > 1 ? "s" : ""
        } ${productName} ${variant.name}!`
      );
      const phoneNumber = "5511999999999"; // Replace with your actual WhatsApp number
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
      window.open(whatsappUrl, "_blank");
    }
  };

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(newQuantity);
  };

  return (
    <div className={styles.buy_container}>
      <QuantitySelector onChange={handleQuantityChange} />
      <button
        className={styles.button}
        disabled={!isEnabled}
        onClick={handleBuy}
      >
        {isEnabled ? "Comprar" : "Selecione uma variante"}
      </button>
    </div>
  );
}
