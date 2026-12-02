import styles from "./styles.module.scss";

export default function Experience() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.leftSide}>
          {/* Adicionando a classe para posicionar as imagens */}
          <div className={styles.imageWrapper}>
            <img
              src="/pictures/Picture2.png"
              alt="Imagem de Fundo"
              className={styles.backgroundImage}
            />
            <img
              src="/logo/primeac.png"
              alt="Logo PrimeAC"
              className={styles.logoImage}
            />
          </div>
        </div>

        <div className={styles.rightSide}>
          <h2>Nossa ampla experiência</h2>

          <div className={styles.card}>
            <div className={styles.icon}>
              <img src="/Icons/Dialog.png" />
            </div>
            <div className={styles.text}>
              <h3>+ de 80 Municípios atendidos</h3>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.icon}>
              <img
                src="/Icons/Handshake2.png"
                className={styles.transparentIcon}
              />
            </div>
            <div className={styles.text}>
              <h3>+ de 690 milhões de Instrumentos vigentes em Execução</h3>
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.icon}>
              <img
                src="/Icons/Increase2.png"
                className={styles.transparentIcon}
              />
            </div>
            <div className={styles.text}>
              <h3>
                + de 5 mil instrumentos com processo finalizado e Prestação de
                Contas APROVADA
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
