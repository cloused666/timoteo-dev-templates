import styles from "./DiscountBanner.module.scss";

export default function DiscountBanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.content}>
        <div className={styles.title}>
          <h2>Ganhe 25% Na Sua Primeira Compra!</h2>{" "}
        </div>
        <div className={styles.botao}>
          <button>
            {" "}
            <a href="/products">COMPRE AGORA</a>
          </button>
        </div>
      </div>
    </section>
  );
}
