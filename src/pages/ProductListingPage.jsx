import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from './Layout';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing';
import FilterGroup from '../components/FilterGroup';
import { products } from '../data/products';
import './ProductListingPage.css';

const groups = [
  { key: 'brand', title: 'Marca', inputType: 'checkbox', options: [{ text: 'Nike', value: 'nike' }, { text: 'Adidas', value: 'adidas' }, { text: 'Puma', value: 'puma' }, { text: 'Asics', value: 'asics' }] },
  { key: 'category', title: 'Categoria', inputType: 'checkbox', options: [{ text: 'Tênis', value: 'tenis' }] },
  { key: 'gender', title: 'Gênero', inputType: 'checkbox', options: [{ text: 'Masculino', value: 'masculino' }, { text: 'Feminino', value: 'feminino' }, { text: 'Unissex', value: 'unissex' }] },
  { key: 'state', title: 'Estado', inputType: 'radio', options: [{ text: 'Novo', value: 'novo' }, { text: 'Usado', value: 'usado' }] },
];

const normalize = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export default function ProductListingPage() {
  const [params] = useSearchParams();
  const term = normalize(params.get('filter') || '');
  const [order, setOrder] = useState('asc');
  const [filters, setFilters] = useState({ brand: [], category: [], gender: [], state: [] });

  const handleChange = (key, type) => (value, checked) =>
    setFilters((prev) => ({
      ...prev,
      [key]: type === 'radio' ? [value] : checked ? [...prev[key], value] : prev[key].filter((v) => v !== value),
    }));

  const result = useMemo(() => {
    const list = products.filter((p) => {
      const matchTerm = !term || normalize(`${p.name} ${p.brand} ${p.category}`).includes(term);
      const matchGroups = groups.every(({ key }) => !filters[key].length || filters[key].includes(p[key]));
      return matchTerm && matchGroups;
    });
    const price = (p) => p.priceDiscount ?? p.price;
    return [...list].sort((a, b) => (order === 'asc' ? price(a) - price(b) : price(b) - price(a)));
  }, [term, filters, order]);

  return (
    <Layout>
      <div className="container listing-page">
        <aside className="listing-page__side">
          <div className="listing-page__sort">
            <label htmlFor="order">Ordenar por</label>
            <select id="order" value={order} onChange={(e) => setOrder(e.target.value)}>
              <option value="asc">Menor preço</option>
              <option value="desc">Maior preço</option>
            </select>
          </div>
          <div className="listing-page__filters">
            <h3>Filtrar por</h3>
            <hr />
            {groups.map((g) => (
              <FilterGroup
                key={g.key}
                name={g.key}
                title={g.title}
                inputType={g.inputType}
                options={g.options}
                selected={filters[g.key]}
                onChange={handleChange(g.key, g.inputType)}
              />
            ))}
          </div>
        </aside>
        <div className="listing-page__content">
          <Section title={`${result.length} ${result.length === 1 ? 'produto encontrado' : 'produtos encontrados'}`} titleAlign="left">
            <ProductListing products={result} />
          </Section>
        </div>
      </div>
    </Layout>
  );
}
