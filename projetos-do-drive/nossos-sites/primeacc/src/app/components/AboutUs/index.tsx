import styles from "./styles.module.scss";

export default function AboutUs() {
  return (
    <section className={styles.aboutUs}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <h2 className={styles.title}>Sobre a PRIMEAC</h2>

            <p className={styles.description}>
              Há mais de 14 anos, sabemos das dificuldades enfrentadas pelos
              municípios na busca de recursos para atender as necessidades da
              sociedade, nosso OBJETIVO é auxiliar os gestores nesta busca, ao
              tempo em que contribui para a otimização da aplicação destes
              recursos, cuidando do atendimento da LEGALIDADE num ambiente com
              normas especificas que trazem mudanças constantemente. <br />{" "}
              <br /> Somos uma empresa moderna, cujo foco de negócio é trabalhar
              para que a Administração Municipal seja PLENA e que os gestores
              tenham sucesso no exercício de suas atribuições e competências.
            </p>
            <ul className={styles.achievements}>
              <li>
                <img className={styles.icon} src="image 2.png" alt="" />
                <span className={styles.text}>
                  Mais de 80 municípios satisfeitos
                </span>
              </li>
              <li>
                <img src="specialista.png" alt="" className={styles.icon} />
                <span className={styles.text}>
                  Equipe com mais de 10 especialistas
                </span>
              </li>
              <li>
                <img src="satisfeitos.png" alt="" className={styles.icon} />
                <span className={styles.text}>
                  Disponibilização de Equipe para Capacitação e Treinamentos
                  para servidores municipais
                </span>
              </li>
            </ul>
          </div>
          <div className={styles.imageContent}>
            <img
              src="pictures/primeacc.jpg"
              alt="Equipe Prime AC trabalhando"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
