"use client";

import Link from "next/link";
import { usePathname } from "next/navigation"; // Se quiser destacar o link atual
import { useState } from "react";
import styles from "./styles.module.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  // (Opcional) Para destacar o link ativo:
  const currentPath = usePathname();

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <img src="/logo/logobranca.png" alt="Logo" />
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <ul>
            <li className={currentPath === "/Sismob" ? styles.activeLink : ""}>
              <Link href="/Sismob">SISMOB</Link>
            </li>
            <li className={currentPath === "/Saips" ? styles.activeLink : ""}>
              <Link href="/Saips">SAIPS</Link>
            </li>
            <li className={currentPath === "/Sigtv" ? styles.activeLink : ""}>
              <Link href="/Sigtv">SIGTV</Link>
            </li>
            <li
              className={
                currentPath === "/Transferegov" ? styles.activeLink : ""
              }
            >
              <Link href="/Transferegov">TRANSFEREGOV</Link>
            </li>
            <li className={currentPath === "/Simec" ? styles.activeLink : ""}>
              <Link href="/Simec">SIMEC</Link>
            </li>
            <li
              className={currentPath === "/Investsus" ? styles.activeLink : ""}
            >
              <Link href="/Investsus">INVESTSUS</Link>
            </li>
            <li
              className={currentPath === "/SpSemPapel" ? styles.activeLink : ""}
            >
              <Link href="/SpSemPapel">SP SEM PAPEL</Link>
            </li>
          </ul>
        </nav>

        {/* Botão (desktop) */}
        <button className={styles.buttonHeader}>
          <a href="https://wa.me/5511956663223"> Fale conosco</a>
        </button>

        {/* Hamburger (mobile) */}
        <div
          className={`${styles.hamburger} ${menuOpen ? styles.open : ""}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>

      {/* NAV MENU (mobile) */}
      {menuOpen && (
        <nav className={styles.mobileMenu}>
          <ul>
            {/* Categoria de "Serviços" */}
            <li className={styles.categoryTitle}>Serviços</li>
            <ul className={styles.servicesList}>
              <li
                className={currentPath === "/Sismob" ? styles.activeLink : ""}
              >
                <Link href="/Sismob">
                  <p>SISMOB</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
              <li className={currentPath === "/Saips" ? styles.activeLink : ""}>
                <Link href="/Saips">
                  <p>SAIPS</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
              <li className={currentPath === "/Sigtv" ? styles.activeLink : ""}>
                <Link href="/Sigtv">
                  <p>SIGTV</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
              <li
                className={
                  currentPath === "/Transferegov" ? styles.activeLink : ""
                }
              >
                <Link href="/Transferegov">
                  <p>TRANSFEREGOV</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
              <li className={currentPath === "/Simec" ? styles.activeLink : ""}>
                <Link href="/Simec">
                  <p>SIMEC</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
              <li
                className={
                  currentPath === "/Investsus" ? styles.activeLink : ""
                }
              >
                <Link href="/Investsus">
                  <p>INVESTSUS</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
              <li
                className={
                  currentPath === "/SpSemPapel" ? styles.activeLink : ""
                }
              >
                <Link href="/SpSemPapel">
                  <p>SP SEM PAPEL</p>
                  <img
                    src="/Icons/arrow.png"
                    alt="Seta para a direita"
                    className={styles.arrowIcon}
                  />
                </Link>
              </li>
            </ul>

            {/* Exemplo de outra categoria (se quiser) */}
          </ul>
        </nav>
      )}
    </div>
  );
}
