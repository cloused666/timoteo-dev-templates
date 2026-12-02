import styles from "./CategoryCards.module.scss";

const categories = [
  {
    title: "Qualidade Apple",
    description: "Confira nossos produtos Apple",
    action: <a href="/products">COMPRAR AGORA</a>,
  },
  {
    title: "Proteção Samsung",
    description: "Confira nossos produtos Samsung!",
    action: <a href="/products">COMPRAR AGORA</a>,
  },
  {
    title: "Novidades Xiaomi",
    description: "Confira nossos produtos Xiaomi",
    action: <a href="/products">COMPRAR AGORA</a>,
  },
];

export default function CategoryCards() {
  return (
    <section className={styles.categories}>
      {categories.map((category, index) => (
        <div key={index} className={styles.card}>
          <h3>{category.title}</h3>
          <p>{category.description}</p>
          <button>{category.action}</button>
        </div>
      ))}
    </section>
  );
}
