import styles from "./styles.module.scss";

export default function ProductSort() {
  return (
    <div className={styles.product_sort}>
      <label htmlFor="sort" className={styles.product_sort__label}>
        Ordernar por:
      </label>
      <select id="sort" className={styles.product_sort__select}>
        <option value="featured">Promocoes</option>
        <option value="price-low-high">Preco: Crescente</option>
        <option value="price-high-low">Preco: Decrescente</option>
        <option value="newest">Recentes</option>
      </select>
    </div>
  );
}
