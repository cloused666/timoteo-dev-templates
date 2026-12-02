"use client";

import styles from "./styles.module.scss";

export default function Banner() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1>Interessado?</h1>
        <p>
          Descubra como nossas soluções em recursos públicos podem ajudar a sua
          gestão.
        </p>
        <button
          className={styles.buttonHeader}
          onClick={() =>
            window.open(
              `https://wa.me/5511956663223?text=${encodeURIComponent(
                "Olá! Quero saber mais da PRIMEAC"
              )}`
            )
          }
        >
          Contato
        </button>
      </div>
    </div>
  );
}
