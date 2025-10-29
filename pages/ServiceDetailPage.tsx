
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ALL_SERVICES } from '../constants';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';

const ServiceDetailPage = () => {
  const { slug } = useParams();
  const service = ALL_SERVICES.find(s => s.slug === slug);

  if (!service) {
    return (
      <div className="text-center py-24">
        <h1 className="text-4xl font-bold text-white">Service Not Found</h1>
        <Link to="/services" className="mt-4 inline-block text-cyan-400 hover:underline">
          &larr; Back to Services
        </Link>
      </div>
    );
  }

  const otherServices = ALL_SERVICES.filter(s => s.slug !== slug).slice(0, 3);

  return (
    <div>
      <PageHeader
        title={service.title}
        subtitle={service.shortDescription}
      />
      <div className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="prose prose-invert prose-lg max-w-none text-slate-300">
                  {typeof service.longDescription === 'string' ? <p>{service.longDescription}</p> : service.longDescription}
                </div>
              </ScrollReveal>
            </div>
            <aside>
              <ScrollReveal delay={200}>
                <div className="bg-slate-800/50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold text-white mb-4">Other Services</h3>
                  <ul className="space-y-3">
                    {otherServices.map(s => (
                      <li key={s.slug}>
                        <Link to={`/services/${s.slug}`} className="block p-3 rounded-md hover:bg-slate-700/50 transition-colors">
                            <span className="font-semibold text-white">{s.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to="/services" className="mt-6 block w-full text-center bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300">
                    View All Services
                  </Link>
                </div>
              </ScrollReveal>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
