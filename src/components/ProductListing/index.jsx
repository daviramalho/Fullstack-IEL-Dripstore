import ProductCard from '../ProductCard';
import './styles.css';

export default function ProductListing({ products = [] }) {
  if (!products.length) return <p className="product-listing__empty">Nenhum produto encontrado. Tente outro termo ou limpe os filtros.</p>;
  return (
    <div className="product-listing">
      {products.map((p, i) => (
        <ProductCard key={p.id ?? i} {...p} />
      ))}
    </div>
  );
}
