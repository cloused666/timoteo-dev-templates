import Image from "next/image";
import styles from "./styles.module.scss";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";

export default function Transferegov() {
  return (
    <>
      <Header />

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.boxcontent}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>TRANSFEREGOV</h1>
            <p className={styles.heroSubtitle}>
              Gerenciamento de Propostas e Repasses Fundo a Fundo
            </p>
            <p className={styles.heroDescription}>
              O Transferegov.br constitui ferramenta integrada e centralizada,
              com dados abertos, destinada à informatização e à
              operacionalização das transferências de recursos oriundos do
              Orçamento Fiscal e da Seguridade Social da União a órgão ou
              entidade da administração pública estadual, distrital, municipal,
              direta ou indireta, consórcios públicos e entidades privadas sem
              fins lucrativos.
            </p>
          </div>

          <div className={styles.heroImage}>
            <Image
              src="/Icons/gov.png"
              alt="Ilustração representando o transferegov"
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
            Precisa de ajuda com o TRANSFEREGOV?
          </h3>
          <p className={styles.ctaText}>
            Nossa equipe de especialistas está pronta para auxiliar seu
            município ou entidade a maximizar os benefícios do TRANSFEREGOV.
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
