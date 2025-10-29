
import React from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { ALL_SERVICES } from '../constants';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
    return (
        <div className="bg-slate-800/50 rounded-lg p-8 h-full flex flex-col transition-all duration-300 hover:bg-slate-800 hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/10">
            {service.icon && <service.icon className="w-12 h-12 mb-4 text-cyan-400"/>}
            <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
            <p className="text-slate-400 mb-6 flex-grow">{service.shortDescription}</p>
            <Link to={`/services/${service.slug}`} className="mt-auto font-semibold text-cyan-400 hover:text-cyan-300 transition-colors self-start">
                Know More &rarr;
            </Link>
        </div>
    );
};


const ServicesPage = () => {
  return (
    <div>
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive IT solutions tailored to fuel your business growth and success."
      />
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ALL_SERVICES.map((service, index) => (
              <ScrollReveal key={service.slug} delay={index * 50}>
                <ServiceCard service={service} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
