import Image from "next/image";
import styles from "./styles.module.scss";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";

export default function INVESTSUS() {
  return (
    <>
      <Header />
      <section className={styles.hero}>
        <div className={styles.boxcontent}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>INVESTSUS</h1>
            <p className={styles.heroSubtitle}>
              Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis
              no INVESTSUS desde a captação do Recurso até a Prestação de
              Contas.
            </p>
            <p className={styles.heroDescription}>
              O Sistema INVESTSUS é uma plataforma do Ministério da Saúde (MS)
              do Brasil, criada com o objetivo de gerenciar e monitorar o uso de
              recursos financeiros destinados à saúde pública no país...
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/Icons/innv.png"
              alt="Ilustração representando o INVESTSUS"
              width={400}
              height={200}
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
          <h3 className={styles.ctaTitle}>Precisa de ajuda com o INVESTUS?</h3>
          <p className={styles.ctaText}>
            Nossa equipe de especialistas está pronta para auxiliar seu
            município ou entidade a maximizar os benefícios do INVESTUS.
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
