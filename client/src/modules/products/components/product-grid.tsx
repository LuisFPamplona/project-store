import { getProducts } from "../services/products.service";
import ProductCard from "./product-card";

export async function ProductGrid() {
  const products = await getProducts();

  return (
    <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}
