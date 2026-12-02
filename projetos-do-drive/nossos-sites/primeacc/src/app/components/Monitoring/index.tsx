import styles from "./styles.module.scss";

export default function Monitoring() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h5>UMA BOA GESTÃO</h5>
          <h1>
            Reflete diretamente no desenvolvimento do país e na efetividade de
            suas políticas públicas.
          </h1>
        </div>

        <div className={styles.cards}>
          {/* Card 1 - Aquisições */}
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <img src="/Icons/UserCirclePlus.png" />
            </div>
            <h3>Aquisições</h3>
            <p>
              Adquirimos recursos de qualidade de forma eficiente para nossos
              clientes.
            </p>
            <a href="#">Saiba Mais →</a>
          </div>

          {/* Card 2 - Engajamento */}
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <img src="/Icons/ShuffleAngular.png" />
            </div>
            <h3>Captação</h3>
            <p>
              Maximizamos a captação de recursos em cada area governamental.
            </p>
            <a href="#">Saiba Mais →</a>
          </div>

          {/* Card 3 - Motor de Desempenho */}
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <img src="/Icons/ChartLine.png" />
            </div>
            <h3>Motor de Desempenho</h3>
            <p>Nossa atuação contínua é focada em resultados.</p>
            <a href="#">Saiba Mais →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
