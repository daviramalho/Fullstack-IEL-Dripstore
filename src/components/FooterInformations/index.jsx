import { Link } from 'react-router-dom';

export default function FooterInformations({ title, informations = [] }) {
  return (
    <div className="footer-info">
      <h3>{title}</h3>
      <ul>
        {informations.map((info) => (
          <li key={info.text}>
            <Link to={info.link}>{info.text}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
