import Image from "next/image";
import styles from "./styles.module.scss";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";

export default function SpSemPapel() {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.boxcontent}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>SP SEM PAPEL</h1>
            <p className={styles.heroSubtitle}>
              Gerenciamento de Propostas e Repasses Fundo a Fundo
            </p>
            <p className={styles.heroDescription}>
              O Sistema SP SEM PAPEL (Sistema Integrado de Monitoramento,
              Execução e Controle) é uma plataforma do Ministério da Educação
              (MEC) do Brasil, utilizada para o acompanhamento e a gestão de
              programas e projetos educacionais, especialmente no âmbito da
              educação básica. O sistema visa tornar mais eficiente a execução
              de recursos financeiros e a monitorização das ações e projetos no
              setor educacional.
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/image.png"
              alt="Ilustração representando o SISMEC"
              width={600}
              height={400}
            />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className={styles.features}>
        <div className={styles.featuresContent}>
          <h2 className={styles.featuresTitle}>Principais características</h2>
          <ul className={styles.featuresList}>
            <li>Gerenciamento de Propostas</li>
            <li>Programas</li>
            <li> Convênios</li>
            <li>Contratos de Repasse</li>
          </ul>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className={styles.ctaSection}>
        <div className={styles.ctaSectionContent}>
          <h3 className={styles.ctaTitle}>
            Precisa de ajuda com o SP SEM PAPEL?
          </h3>
          <p className={styles.ctaText}>
            Nossa equipe de especialistas está pronta para auxiliar seu
            município ou entidade a maximizar os benefícios do SP SEM PAPEL.
          </p>
          <button className={styles.ctaButton}>
            {" "}
            <a href="https://wa.me/5511956663223">Entre em contato</a>
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}
