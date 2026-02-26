import React from 'react';
import './App.css';

type CardProps = {
  title: string;
  className?: string;
  children: React.ReactNode;
};

const Card: React.FC<CardProps> = ({ title, className = '', children }) => {
  const cardClassName = `card ${className}`.trim();

  return (
    <article className={cardClassName}>
      <h3 className="card-title">{title}</h3>
      <div className="card-body">{children}</div>
    </article>
  );
};

type Product = {
  id: number;
  name: string;
  price: number;
};

const products: Product[] = [
  { id: 1, name: 'Widget', price: 9.99 },
  { id: 2, name: 'Gadget', price: 14.5 },
  { id: 3, name: 'Thingamajig', price: 4.75 },
];

const ProductList: React.FC = () => {
  return (
    <div className="product-list">
      {products.map((product) => (
        <Card key={product.id} title={product.name}>
          <p>Price: ${product.price.toFixed(2)}</p>
        </Card>
      ))}
    </div>
  );
};

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <>
      <h2 className="section-title">{title}</h2>
      {children}
    </>
  );
};

function App() {
  return (
    <div className="App">
      <Section title="Products">
        <ProductList />
      </Section>
    </div>
  );
}

export default App;
