import Link from "next/link";
import styles from "./styles.module.scss";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
}: ProductCardProps) {
  return (
    <div className={styles.card}>
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>R${price.toFixed(2)}</p>
      <Link href={`/checkout/${id}`}>
        <button className={styles.button}>Comprar</button>
      </Link>
    </div>
  );
}
