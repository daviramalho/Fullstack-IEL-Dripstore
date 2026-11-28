import { useState } from 'react';
import './styles.css';

export default function ProductOptions({ options = [], radius = '4px', shape = 'square', type = 'text' }) {
  const [selected, setSelected] = useState(null);
  return (
    <div className="product-options">
      {options.map((opt, i) => {
        const style = {
          borderRadius: shape === 'circle' ? '50%' : radius,
          ...(type === 'color' ? { background: opt } : {}),
        };
        return (
          <button
            key={`${opt}-${i}`}
            type="button"
            className={`product-options__item product-options__item--${shape} ${selected === i ? 'selected' : ''}`}
            style={style}
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            aria-label={type === 'color' ? `Cor ${opt}` : `Tamanho ${opt}`}
          >
            {type === 'text' ? opt : null}
          </button>
        );
      })}
    </div>
  );
}
