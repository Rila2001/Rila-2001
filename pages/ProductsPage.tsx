
import React from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { PRODUCTS } from '../constants';
import type { Product } from '../types';

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
    <div className="group bg-slate-800/50 rounded-lg p-8 text-center transition-all duration-300 hover:bg-slate-800 hover:-translate-y-2 hover:shadow-2xl hover:shadow-cyan-500/10">
        <div className="inline-block p-5 rounded-full bg-slate-900 mb-6 transition-colors duration-300 group-hover:bg-cyan-500/10">
            {product.icon && <product.icon className="w-16 h-16 text-cyan-400 transition-transform duration-300 group-hover:scale-110"/>}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
        <p className="text-slate-400">{product.description}</p>
    </div>
);


const ProductsPage = () => {
  return (
    <div>
      <PageHeader
        title="Our Products"
        subtitle="Innovative software solutions designed to streamline your business operations."
      />
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {PRODUCTS.map((product, index) => (
              <ScrollReveal key={product.name} delay={index * 100}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
