import { useParams } from 'react-router-dom';
import Layout from './Layout';
import Gallery from '../components/Gallery';
import BuyBox from '../components/BuyBox';
import ProductOptions from '../components/ProductOptions';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import { products, productImages } from '../data/products';
import './ProductViewPage.css';

export default function ProductViewPage() {
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id) ?? products[0];
  const recommended = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <Layout>
      <div className="container">
        <div className="product-view">
          <Gallery images={productImages} showThumbs width="700px" height="570px" radius="4px" />
          <BuyBox
            name={product.name}
            reference="38416711"
            stars={4.7}
            rating={90}
            price={product.price}
            priceDiscount={product.priceDiscount}
            description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
          >
            <div>
              <h2 className="product-view__label">Tamanho</h2>
              <ProductOptions options={['39', '40', '41', '42', '43']} shape="square" radius="4px" type="text" />
            </div>
            <div>
              <h2 className="product-view__label">Cor</h2>
              <ProductOptions options={['#6FEEFF', '#FF6969', '#5E5E5E', '#6D70B7']} shape="circle" type="color" />
            </div>
          </BuyBox>
        </div>
        <Section title="Produtos recomendados" titleAlign="left" link={{ text: 'Ver todos', href: '/products' }}>
          <ProductListing products={recommended} />
        </Section>
      </div>
    </Layout>
  );
}
