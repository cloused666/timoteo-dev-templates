import ProductGrid2 from "../components/ProductGrid2";
import ProductFilters from "../components/ProductFilters";
import ProductSort from "../components/ProductSort";
import styles from "./productspage.module.scss";

export default function ProductsPage() {
  return (
    <main className={styles.products_page}>
      <div className={styles.products_page__title}>
        <h1>Nossos Produtos</h1>
      </div>
      <div className={styles.products_page__controls}></div>
      <ProductGrid2 />
    </main>
  );
}
