import styles from "./styles.module.scss";

const specifications = [
  { label: "Potência", value: "5000W" },
  { label: "Voltagem", value: "220V" },
  { label: "Combustível", value: "Gasolina" },
  { label: "Autonomia", value: "8h" },
];

export default function SpecList() {
  return (
    <div className={styles.spec_list}>
      <h3 className={styles.spec_list__title}>Especificações</h3>
      <ul className={styles.spec_list__items}>
        {specifications.map((spec, index) => (
          <li key={index} className={styles.spec_list__item}>
            <span className={styles.spec_list__label}>{spec.label}:</span>
            <span className={styles.spec_list__value}>{spec.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
