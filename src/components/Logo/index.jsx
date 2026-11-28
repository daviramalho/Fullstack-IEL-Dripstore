import { Link } from 'react-router-dom';
import logoHeader from '../../assets/logo-header.svg';
import logoFooter from '../../assets/logo-footer.svg';

export default function Logo({ white = false }) {
  return (
    <Link to="/" aria-label="Digital Store - página inicial">
      <img src={white ? logoFooter : logoHeader} alt="Digital Store" width={253} height={44} />
    </Link>
  );
}
