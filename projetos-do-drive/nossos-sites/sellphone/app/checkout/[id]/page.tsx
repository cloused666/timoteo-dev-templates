import ProductImage from "../../components/ProductImage";
import ProductInfo from "../../components/ProductInfo";
import { products } from "../../lib/data/products";
import styles from "../styles.module.scss";

interface Props {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.id === parseInt(params.id));

  if (!product) {
    return <div>Produto não encontrado</div>;
  }

  return (
    <main className={styles.main}>
      <div className={styles.image_section}>
        <ProductImage product={product} />
      </div>
      <div className={styles.info_section}>
        <ProductInfo product={product} />
      </div>
    </main>
  );
}
