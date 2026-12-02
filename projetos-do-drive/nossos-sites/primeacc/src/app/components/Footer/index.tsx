"use client";

import styles from "./styles.module.scss";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Seção de cima */}
        <div className={styles.topSection}>
          <div className={styles.logoSection}>
            <img
              src="/logo/logobranca.png"
              alt="PRIMEAC logo"
              className={styles.logo}
            />
            <div className={styles.languages}>
              <span>Português (Brasil)</span>
            </div>
            <button
              className={styles.contactButton}
              onClick={() =>
                window.open(
                  `https://wa.me/5511956663223?text=${encodeURIComponent(
                    "Olá! Quero saber mais da PRIMEAC"
                  )}`
                )
              }
            >
              Fale Conosco
            </button>
          </div>

          <div className={styles.linksSection}>
            <h4>LINKS POPULARES</h4>
            <ul>
              <li>
                <a href="/Sismob">SISMOB</a>
              </li>
              <li>
                <a href="/Saips">SAIPS</a>
              </li>
              <li>
                <a href="/Sigtv">SIGTV</a>
              </li>
              <li>
                <a href="/Transferegov">TRANSFEREGOV</a>
              </li>
              <li>
                <a href="/Simec">SIMEC</a>
              </li>
              <li>
                <a href="/Investus">INVESTUS</a>
              </li>
              <li>
                <a href="/SpSemPapel">SP SEM PAPEL</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Seção de baixo */}
        <div className={styles.bottomSection}>
          <span>Política de Privacidade</span>
          <span>Cookies</span>
          <span>&copy; 2024 PRIMEAC. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
