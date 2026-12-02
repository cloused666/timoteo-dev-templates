import Link from "next/link";
import Image from "next/image";
import styles from "./Header.module.scss";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <Image src="/logo.png" alt="Store Logo" width={120} height={40} />
        </Link>
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/products">Produtos</Link>
        </nav>
        <div className={styles.cart}>
          <span>R$0.00</span>
          <span className={styles.cartCount}>0</span>
        </div>
      </div>
    </header>
  );
}
