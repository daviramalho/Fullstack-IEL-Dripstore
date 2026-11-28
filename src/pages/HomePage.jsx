import Layout from './Layout';
import Gallery from '../components/Gallery';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import { homeSlides, products } from '../data/products';
import './HomePage.css';

export default function HomePage() {
  return (
    <Layout>
      <Gallery images={homeSlides} width="1440" height="681" />
      <div className="container">
        <Section title="Coleções em destaque" titleAlign="center">
          <div className="collections">
            {[1, 2, 3].map((n) => (
              <img key={n} src={`/collection-${n}.svg`} alt={`Coleção ${n}`} />
            ))}
          </div>
        </Section>
        <Section title="Produtos em alta" titleAlign="left" link={{ text: 'Ver todos', href: '/products' }}>
          <ProductListing products={products} />
        </Section>
      </div>
    </Layout>
  );
}
