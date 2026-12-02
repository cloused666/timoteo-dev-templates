import { Icon, icons } from "lucide-react";
import styles from "./Testimonials.module.scss";

const testimonials = [
  {
    text: "Já comprei vários capinhas nessa loja e nunca me decepcionei. Os produtos são de ótima qualidade, duráveis e protegem bem o celular e têm um ótimo custo-benefício. Além disso, o atendimento ao cliente é excelente!",
    author: "Mike Kuria",
  },
  {
    text: "A loja oferece um ótimo serviço! A capinha que comprei não só é bonita, mas também protege muito bem o celular. A compra foi fácil e a entrega dentro do prazo. Recomendo muito!",
    author: "Mike Sender",
  },
  {
    text: "A loja oferece um ótimo serviço! A capinha que comprei não só é bonita, mas também protege muito bem o celular e a entrega dentro do prazo. Recomendo!",
    author: "Mike Sender",
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <h1>Depoimentos</h1>
      <div className={styles.grid}>
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className={`${styles.card} ${index === 1 ? styles.featured : ""}`}
          >
            <div className={styles.textContent}>
              <p>{testimonial.text}</p>
            </div>
            <div className={styles.cardHeader}>
              <img
                src="cliente.png"
                alt="Client Avatar"
                className={styles.clientImage}
              />
              <div className={styles.author}>{testimonial.author}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
