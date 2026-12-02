import styles from "./Discounts.module.scss";
import CategoryCards from "@/app/components/CategoryCards";
import DiscountBanner from "@/app/components/DiscountBanner";

const Discounts = () => {
  return (
    <div className={styles.container}>
      <CategoryCards />
      <DiscountBanner />
      <div className={styles.texto}>
        <p>Experimente de graça. Não é necessário registro.</p>
      </div>
    </div>
  );
};

export default Discounts;
