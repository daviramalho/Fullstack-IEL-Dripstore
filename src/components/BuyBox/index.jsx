import starIcon from '../../assets/star-icon.svg';
import { formatPrice } from '../../utils';
import './styles.css';

export default function BuyBox({ name, reference, stars, rating, price, priceDiscount, description, children }) {
  return (
    <div className="buy-box">
      <h1 className="buy-box__name">{name}</h1>
      <p className="buy-box__reference">Casual | Nike | REF:{reference}</p>
      <div className="buy-box__rating">
        <span className="buy-box__stars">{stars} <img src={starIcon} alt="estrelas" width={16} height={16} /></span>
        <span className="buy-box__count">({rating} avaliações)</span>
      </div>
      <div className="buy-box__prices">
        {priceDiscount ? (
          <>
            <span className="buy-box__price--old">{formatPrice(price)}</span>
            <span className="buy-box__price-main">{formatPrice(priceDiscount)}</span>
          </>
        ) : (
          <span className="buy-box__price-main">{formatPrice(price)}</span>
        )}
      </div>
      <div className="buy-box__description">
        <h2>Descrição do produto</h2>
        <p>{description}</p>
      </div>
      {children}
      <button className="buy-box__cta" type="button">COMPRAR</button>
    </div>
  );
}
