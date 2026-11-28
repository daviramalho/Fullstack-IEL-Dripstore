import { Link } from 'react-router-dom';
import './styles.css';

export default function Section({ title, titleAlign = 'left', link, children }) {
  return (
    <section className="section">
      <div className={`section__head section__head--${titleAlign}`}>
        <h2>{title}</h2>
        {link && (
          link.href.startsWith('http')
            ? <a href={link.href}>{link.text}</a>
            : <Link to={link.href}>{link.text}</Link>
        )}
      </div>
      {children}
    </section>
  );
}
