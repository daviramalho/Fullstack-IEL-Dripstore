import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from '../Logo';
import searchIcon from '../../assets/icons/search.svg';
import cartIcon from '../../assets/icons/cart.svg';
import './styles.css';

const links = [
  { to: '/', text: 'Home' },
  { to: '/products', text: 'Produtos' },
  { to: '/categories', text: 'Categorias' },
  { to: '/orders', text: 'Meus Pedidos' },
];

export default function Header() {
  const [term, setTerm] = useState('');
  const navigate = useNavigate();

  // Enter no input e clique na lupa disparam o submit do form
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/products?filter=${encodeURIComponent(term.trim())}`);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__top">
          <Logo />
          <form className="header__search" onSubmit={handleSubmit} role="search">
            <input
              type="search"
              placeholder="Pesquisar produto..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              aria-label="Pesquisar produto"
            />
            <button type="submit" aria-label="Pesquisar">
              <img src={searchIcon} alt="" width={24} height={24} />
            </button>
          </form>
          <div className="header__redirect">
            <Link to="/signup" className="header__signup">Cadastre-se</Link>
            <Link to="/login" className="header__login">Entrar</Link>
          </div>
          <img src={cartIcon} alt="Carrinho de compras" width={28} height={28} />
        </div>
        <nav className="header__nav" aria-label="Navegação principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
              {l.text}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
