import { useState } from 'react';
import arrowLeft from '../../assets/icons/arrow-left.svg';
import arrowRight from '../../assets/icons/arrow-right.svg';
import './styles.css';

export default function Gallery({ className = '', width, height, radius = '0px', showThumbs, images = [] }) {
  const [index, setIndex] = useState(0);
  const last = images.length - 1;
  const w = width ? `${parseInt(width, 10)}px` : '100%';
  const h = height ? `${parseInt(height, 10)}px` : 'auto';

  return (
    <div className={`gallery ${className}`} style={{ maxWidth: w, width: '100%' }}>
      <div className="gallery__viewport" style={{ height: h, borderRadius: radius, aspectRatio: width && height ? `${parseInt(width, 10)} / ${parseInt(height, 10)}` : undefined }}>
        <div className="gallery__track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((img, i) => (
            <img key={img.src} src={img.src} alt={`Imagem ${i + 1} de ${images.length}`} />
          ))}
        </div>
        <button className="gallery__arrow gallery__arrow--left" onClick={() => setIndex((i) => i - 1)} disabled={index === 0} aria-label="Imagem anterior">
          <img src={arrowLeft} alt="" />
        </button>
        <button className="gallery__arrow gallery__arrow--right" onClick={() => setIndex((i) => i + 1)} disabled={index === last} aria-label="Próxima imagem">
          <img src={arrowRight} alt="" />
        </button>
      </div>
      {showThumbs !== undefined && showThumbs !== false && (
        <div className="gallery__thumbs">
          {images.map((img, i) => (
            <button
              key={img.src}
              className={i === index ? 'selected' : ''}
              style={{ borderRadius: radius }}
              onClick={() => setIndex(i)}
              aria-label={`Ver imagem ${i + 1}`}
              aria-current={i === index}
            >
              <img src={img.src} alt="" width={117} height={95} style={{ borderRadius: radius }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
