import styles from "./Features.module.scss";

const features = [
  {
    title: "Frete Grátis",
    subtitle: "Acima de $850",
    icon: "truck.svg",
  },
  {
    title: "Certificado original",
    subtitle: "100% Garantido",
    icon: "address-book.svg",
  },
  {
    title: "Muita Economia",
    subtitle: "No menor preço",
    icon: "money.svg",
  },
  {
    title: "Devolução Fácil",
    subtitle: "Sem perguntas",
    icon: "recycle.svg",
  },
];

export default function Features() {
  return (
    <section className={styles.features}>
      {features.map((feature, index) => (
        <div key={index} className={styles.container}>
          <div className={styles.feature}>
            <img
              src={feature.icon}
              alt={feature.title}
              className={styles.icon}
              width={24}
              height={24}
            />
            <h3>{feature.title}</h3>
            <p>{feature.subtitle}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
