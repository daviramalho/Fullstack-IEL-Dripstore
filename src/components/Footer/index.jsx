import Logo from '../Logo';
import FooterInformations from '../FooterInformations';
import facebook from '../../assets/icons/facebook.svg';
import instagram from '../../assets/icons/instagram.svg';
import twitter from '../../assets/icons/twitter.svg';
import './styles.css';

const about = [
  { text: 'Sobre Drip Store', link: '/about' },
  { text: 'Segurança', link: '/security' },
  { text: 'Wishlist', link: '/wishlist' },
  { text: 'Blog', link: '/blog' },
  { text: 'Trabalhe conosco', link: '/jobs' },
  { text: 'Meus Pedidos', link: '/orders' },
];
const categories = [
  { text: 'Camisetas', link: '/products?filter=camisetas' },
  { text: 'Calças', link: '/products?filter=calcas' },
  { text: 'Bonés', link: '/products?filter=bones' },
  { text: 'Headphones', link: '/products?filter=headphones' },
  { text: 'Tênis', link: '/products?filter=tenis' },
];
const contact = [
  { text: 'Av. Santos Dumont, 1510 - 1 andar - Aldeota, Fortaleza - CE, 60150-161', link: '/contact' },
  { text: '(85) 3051-3411', link: '/contact' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Logo white />
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            <div className="footer__social">
              <a href="https://facebook.com" aria-label="Facebook" target="_blank" rel="noreferrer"><img src={facebook} alt="" /></a>
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><img src={instagram} alt="" /></a>
              <a href="https://twitter.com" aria-label="Twitter" target="_blank" rel="noreferrer"><img src={twitter} alt="" /></a>
            </div>
          </div>
          <FooterInformations title="Informação" informations={about} />
          <FooterInformations title="Categorias" informations={categories} />
          <FooterInformations title="Contato" informations={contact} />
        </div>
        <hr />
        <p className="footer__copy">© {new Date().getFullYear()} Digital Store</p>
      </div>
    </footer>
  );
}
