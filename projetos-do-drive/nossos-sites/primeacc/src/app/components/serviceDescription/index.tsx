import styles from "./styles.module.scss";

export default function ServiceDescription() {
  return (
    <section className={styles.serviceDescription}>
      <div className={styles.container}>
        <h2 className={styles.title}>Excelência em Climatização</h2>
        <p className={styles.description}>
          Na Prime AC, oferecemos soluções completas em ar condicionado para
          garantir o máximo conforto e eficiência energética para sua casa ou
          empresa. Nossa equipe de especialistas altamente treinados está pronta
          para atender todas as suas necessidades de climatização.
        </p>
        <div className={styles.features}>
          <div className={styles.feature}>
            <span className={styles.icon}>
              <img
                src="/Icons/qualidade.png"
                alt="Qualidade Garantida"
                className={styles.iconImage}
              />
            </span>
            <h3>Qualidade Garantida</h3>
            <p>
              Utilizamos apenas equipamentos e peças de marcas reconhecidas no
              mercado.
            </p>
          </div>
          <div className={styles.feature}>
            <span className={styles.icon}>
              <img
                src="/Icons/time.png"
                alt="Eficiência Energética"
                className={styles.iconImage}
              />
            </span>
            <h3>Segurança de Processo</h3>
            <p>
              Nossas soluções são projetadas para otimizar o consumo de tempo.
            </p>
          </div>
          <div className={styles.feature}>
            <span className={styles.icon}>
              <img
                src="/Icons/segurança.png"
                alt="Suporte Técnico"
                className={styles.iconImage}
              />
            </span>
            <h3>Suporte</h3>
            <p>
              Oferecemos assistência, rápida e eficiente sempre que você
              precisar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
