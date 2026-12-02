"use client";

import styles from "./styles.module.scss";

export default function TopSection() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1>Gestão de Recursos Públicos</h1>
        <p>
          Quando o assunto é Assessoria e Consultoria, nossa equipe se destaca
          pela experiência e dedicação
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
          Saiba Mais
        </button>
      </div>
    </div>
  );
}
