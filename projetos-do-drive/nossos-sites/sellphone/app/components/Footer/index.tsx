import Image from "next/image"
import styles from "./Footer.module.scss"

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Image src="/logo.png" alt="Store Logo" width={120} height={40} />
          <p>
            Maecenas mi justo, interdum at consectetur vel, tristique et arcu. Ut quis eros blandit, ultrices diam in,
            elementum ex. Suspendisse quis faucibus urna. Suspendisse pellentesque.
          </p>
        </div>
        <div className={styles.navigation}>
          <h3>Navegação</h3>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/products">Produtos</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>Copyright © 2025 | SellPhone</p>
      </div>
    </footer>
  )
}

