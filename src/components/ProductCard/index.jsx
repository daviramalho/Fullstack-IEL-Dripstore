import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils';
import './styles.css';

export default function ProductCard({ id, image, name, price, priceDiscount }) {
  const content = (
    <>
      <div className="product-card__image">
        <img src={image} alt={name} width={292} height={321} />
      </div>
      <p className="product-card__name">{name}</p>
      <p className="product-card__prices">
        <span className={priceDiscount ? 'product-card__price product-card__price--old' : 'product-card__price'}>
          {formatPrice(price)}
        </span>
        {priceDiscount && <span className="product-card__price">{formatPrice(priceDiscount)}</span>}
      </p>
    </>
  );
  return id ? <Link to={`/product/${id}`} className="product-card">{content}</Link> : <div className="product-card">{content}</div>;
}
