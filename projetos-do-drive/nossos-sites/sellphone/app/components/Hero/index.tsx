import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.content}>
          <span className={styles.tag}>Novidade!</span>
          <h1>Proteção e utilidade</h1>
          <p>
            Descubra capinhas que unem segurança e sofisticação. Designs
            exclusivos, materiais de alta qualidade e proteção máxima para o seu
            dispositivo. Eleve seu estilo sem abrir mão da resistência!
          </p>
          <button className={styles.cta}>
            <a href="/products">COMPRE JÁ</a>
          </button>
        </div>
        <div className={styles.imageWrapper}>
          <video src="capinhahero.mp4" autoPlay loop muted />
        </div>
      </section>
    </div>
  );
}
