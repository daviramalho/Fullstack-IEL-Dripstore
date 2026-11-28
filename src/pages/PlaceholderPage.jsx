import Layout from './Layout';
import Section from '../components/Section';

export default function PlaceholderPage({ title }) {
  return (
    <Layout>
      <div className="container">
        <Section title={title} titleAlign="center">
          <p style={{ textAlign: 'center', color: 'var(--dark-gray-3)' }}>Esta página ainda não faz parte do escopo do projeto.</p>
        </Section>
      </div>
    </Layout>
  );
}
