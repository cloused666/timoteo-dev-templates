import styles from "./styles.module.scss";

const categories = ["Todos", "iPhone", "Samsung", "Xiaomi"];
const colors = ["Todos", "Preto", "Branco", "Vermelho", "Azul"];

export default function ProductFilters() {
  return (
    <div className={styles.product_filters}>
      <div className={styles.product_filters__group1}>
        <h3 className={styles.product_filters__title}>Categorias</h3>
        <ul className={styles.product_filters__list}>
          {categories.map((category) => (
            <li key={category}>
              <label className={styles.product_filters__label}>
                <input
                  type="checkbox"
                  className={styles.product_filters__checkbox}
                />
                {category}
              </label>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.product_filters__group2}>
        <h3 className={styles.product_filters__title}>Cores</h3>
        <ul className={styles.product_filters__list}>
          {colors.map((color) => (
            <li key={color}>
              <label className={styles.product_filters__label}>
                <input
                  type="checkbox"
                  className={styles.product_filters__checkbox}
                />
                {color}
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
