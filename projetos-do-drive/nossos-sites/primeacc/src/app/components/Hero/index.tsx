import styles from "./styles.module.scss";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Conforto e Qualidade
          <strong>Prime AC</strong>
        </h1>
        <p className={styles.subtitle}>
          Soluções completas em ar condicionado para sua casa ou empresa.
          Qualidade, eficiência e conforto térmico garantidos.
        </p>
        <div className={styles.cta}>
          <button className={styles.primaryButton}>Nossos Serviços</button>
          <button className={styles.secondaryButton}>Fale Conosco</button>
        </div>
      </div>
    </section>
  );
}
