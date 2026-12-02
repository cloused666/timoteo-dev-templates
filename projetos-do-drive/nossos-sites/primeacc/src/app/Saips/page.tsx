import Image from "next/image";
import styles from "./styles.module.scss";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";

export default function Saips() {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className={styles.hero}>
        {/* Adicionamos a div .boxcontent para limitar a largura em 1440px */}
        <div className={styles.boxcontent}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>SAIPS</h1>
            <p className={styles.heroSubtitle}>
              Gerenciamento de Propostas e Repasses “Fundo a Fundo” disponíveis
              no SAIPS desde a captação do Recurso até a Prestação de Contas.
            </p>
            <p className={styles.heroDescription}>
              O SAIPS (Sistema de Acompanhamento de Indicadores de Política de
              Saúde) é uma plataforma do Ministério da Saúde (MS) do Brasil
              voltada para o monitoramento e acompanhamento de indicadores
              relacionados à saúde pública. Ele é utilizado para gerenciar,
              acompanhar e avaliar a implementação de políticas de saúde no
              Brasil, especialmente no que se refere ao planejamento e gestão
              das ações do Sistema Único de Saúde (SUS).
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/Icons/saips2.png"
              alt="Ilustração representando o transferegov"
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
          <h3 className={styles.ctaTitle}>Precisa de ajuda com o SAIPS?</h3>
          <p className={styles.ctaText}>
            Nossa equipe de especialistas está pronta para auxiliar seu
            município ou entidade a maximizar os benefícios do SAIPS.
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
