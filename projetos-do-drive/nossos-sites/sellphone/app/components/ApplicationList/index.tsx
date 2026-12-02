import styles from "./styles.module.scss";

const applications = [
  "Construção Civil",
  "Eventos",
  "Backup de Energia",
  "Obras em Geral",
];

export default function ApplicationList() {
  return (
    <div className={styles.application_list}>
      <h3 className={styles.application_list__title}>Aplicações</h3>
      <ul className={styles.application_list__items}>
        {applications.map((app, index) => (
          <li key={index} className={styles.application_list__item}>
            {app}
          </li>
        ))}
      </ul>
    </div>
  );
}
