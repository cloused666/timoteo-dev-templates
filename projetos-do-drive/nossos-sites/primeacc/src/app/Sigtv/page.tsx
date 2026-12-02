import Image from "next/image";
import styles from "./styles.module.scss";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";

export default function Sigtv() {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className={styles.hero}>
        {/* Adicionamos a div .boxcontent para limitar a largura em 1440px */}
        <div className={styles.boxcontent}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>SIGTV</h1>
            <p className={styles.heroSubtitle}>
              Gerenciamento de Programações e Repasses “Fundo a Fundo”
              disponíveis no SIGTV desde a captação do Recurso até a Prestação
              de Contas.
            </p>
            <p className={styles.heroDescription}>
              O SIGTV (Sistema de Gestão de Termos de Parceria e Convênios) do
              Ministério do Desenvolvimento Social (MDS) é uma plataforma criada
              para a gestão e monitoramento de convênios, termos de parceria e
              contratos de repasse celebrados entre o Ministério e entidades
              públicas e privadas. O sistema tem como objetivo otimizar a
              execução e o controle dos recursos transferidos para a execução de
              políticas sociais, além de garantir maior transparência e
              eficiência no uso dos recursos públicos.
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/Icons/sigtv.png"
              alt="Ilustração representando o SIGTV"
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
          <h3 className={styles.ctaTitle}>Precisa de ajuda com o SIGTV?</h3>
          <p className={styles.ctaText}>
            Nossa equipe de especialistas está pronta para auxiliar seu
            município ou entidade a maximizar os benefícios do SIGTV.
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
