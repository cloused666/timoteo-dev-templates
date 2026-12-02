"use client";

import styles from "./styles.module.scss";

export default function Consulting() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Seção da Esquerda (Imagem) */}
        <div className={styles.leftside}>
          <img src="./pictures/Picture.png" alt="Consultoria" />
        </div>

        {/* Seção da Direita (Texto e Botões) */}
        <div className={styles.rightside}>
          <h1>
            Consultoria especializada para Municípios e Entidades do Terceiro
            Setor.
          </h1>
          <p>
            Monitoramento orçamentário de convênios, termos de fomento,
            contratos de repasse, termos de execução descentralizada e demais
            instrumentos.
          </p>

          <div className={styles.buttons}>
            <button
              className={styles.buttonPrimary}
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
            <button
              className={styles.buttonSecondary}
              onClick={() =>
                window.open(
                  `https://wa.me/5511956663223?text=${encodeURIComponent(
                    "Olá! Quero fazer uma consultoria com a PRIMEAC"
                  )}`
                )
              }
            >
              Faça uma Consultoria conosco!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
