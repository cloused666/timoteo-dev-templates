import ProductImage from "../components/ProductImage";
import ProductInfo from "../components/ProductInfo";
import { products } from "../lib/data/products";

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
    <main>
      <ProductImage product={product} />
      <ProductInfo product={product} />
    </main>
  );
}
