import { Product } from "../types/product";
import styles from "./styles.module.scss";

interface ProductImageProps {
  product: Product;
}

export default function ProductImage({ product }: ProductImageProps) {
  return (
    <div className={styles.container}>
      <img src={product.image} alt={product.name} className={styles.image} />
    </div>
  );
}
