
import React from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { FOUNDERS } from '../constants';

const AboutPage = () => {
  return (
    <div>
      <PageHeader
        title="About Us"
        subtitle="Driving innovation with passion and expertise."
      />

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
                <img src="https://picsum.photos/seed/about/800/700" alt="IAT Solutions Team" className="rounded-lg shadow-2xl"/>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h2 className="text-3xl font-bold text-white mb-4">Who We Are</h2>
              <p className="mb-4 text-slate-300">
                IAT Solutions is an innovative IT Software Development company founded by a group of highly educated and experienced professionals. We are driven by a shared vision to bridge the gap between industry needs and software innovation. Our team consists of industry stalwarts who are passionate about delivering high-quality, cutting-edge solutions to clients globally.
              </p>
              <p className="text-slate-300">
                At IAT Solutions, we specialize in providing top-tier software development services, focusing on creating powerful and scalable solutions tailored to meet specific client requirements. With expertise in domains such as IoT, finance, healthcare, and more, we continue to push the boundaries of technology. Our commitment to excellence, client satisfaction, and innovation has positioned us as a trusted partner in the industry.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white">Our <span className="gradient-text">Visionaries</span></h2>
            <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">Meet the experienced leaders guiding our mission.</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FOUNDERS.map((founder, index) => (
              <ScrollReveal key={founder.name} delay={index * 100}>
                <div className="bg-slate-800 rounded-lg p-6 text-center h-full transition-all duration-300 hover:bg-slate-700/50 hover:shadow-cyan-500/10 shadow-lg">
                  <img src={founder.imageUrl} alt={founder.name} className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-cyan-500/50" />
                  <h3 className="text-xl font-bold text-white">{founder.name}</h3>
                  <p className="gradient-text font-semibold mb-3">{founder.title}</p>
                  <p className="text-slate-400 text-sm">{founder.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

       <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-6 text-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-white mb-4">Empowering businesses through cutting-edge IT solutions.</h2>
              <p className="max-w-3xl mx-auto text-slate-200">At IAT Solutions, we combine expertise, innovation, and client-centric approaches to deliver high-quality, scalable technology solutions that drive growth and efficiency.</p>
            </ScrollReveal>
          </div>
      </section>
    </div>
  );
};

export default AboutPage;
