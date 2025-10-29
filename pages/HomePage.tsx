
import React from 'react';
import { Link } from 'react-router-dom';
import { FOCUS_AREAS, ALL_SERVICES, DEVELOPMENT_PROCESS } from '../constants';
import ScrollReveal from '../components/ScrollReveal';
import { PhoneIcon, EmailIcon } from '../components/Icons';
import type { Service } from '../types';

const FlipCard: React.FC<{ service: Service }> = ({ service }) => (
    <div className="group h-80 w-full [perspective:1000px]">
        <div className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
            <div className="absolute inset-0 bg-slate-800 rounded-xl p-6 flex flex-col justify-center items-center text-center [backface-visibility:hidden]">
                {service.icon && <service.icon className="w-16 h-16 mb-4 text-cyan-400"/>}
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
            </div>
            <div className="absolute inset-0 h-full w-full rounded-xl bg-gradient-to-br from-blue-600 to-purple-700 p-6 text-center text-white [transform:rotateY(180deg)] [backface-visibility:hidden]">
                <div className="flex flex-col justify-center items-center h-full">
                    <p className="text-sm mb-4">{service.shortDescription}</p>
                    <Link to={`/services/${service.slug}`} className="mt-auto bg-white/20 hover:bg-white/30 text-white font-semibold py-2 px-4 rounded-lg transition-colors">Know More</Link>
                </div>
            </div>
        </div>
    </div>
);


const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-800/20 [mask-image:linear-gradient(to_bottom,white_20%,transparent_100%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
        <div className="relative z-10 container mx-auto px-6">
            <ScrollReveal>
                <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight">
                IAT SOLUTIONS
                </h1>
                <h2 className="text-4xl md:text-7xl font-extrabold gradient-text leading-tight mt-2">
                Your Partner in IT Development
                </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
                <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
                    At IAT Solutions, we empower businesses with innovative, cutting-edge IT solutions that are designed to enhance growth and efficiency. By blending expertise with a client-focused approach, we deliver high-quality, scalable technology services that meet the unique needs of your business.
                </p>
            </ScrollReveal>
            <ScrollReveal delay={400} className="mt-8 flex justify-center gap-4">
                <Link to="/contact" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg transform hover:scale-105">
                    Request a Demo
                </Link>
                <Link to="/contact" className="bg-slate-700/50 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 backdrop-blur-sm">
                    Contact Us
                </Link>
            </ScrollReveal>
        </div>
      </section>

      {/* Focus Areas Section */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {FOCUS_AREAS.map((area, index) => (
                    <ScrollReveal key={area.title} delay={index * 100}>
                        <div className="bg-slate-800/50 p-6 rounded-lg text-center h-full flex flex-col items-center group transition-all duration-300 hover:bg-slate-800 hover:-translate-y-2">
                           <div className="p-4 rounded-full bg-slate-900 mb-4 transition-colors duration-300 group-hover:bg-cyan-500/10">
                             <area.icon className="w-10 h-10 text-cyan-400 transition-transform duration-300 group-hover:scale-110"/>
                           </div>
                           <h3 className="text-xl font-bold text-white mb-2">{area.title}</h3>
                           <p className="text-slate-400">{area.description}</p>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
      </section>

      {/* Web Development Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <ScrollReveal>
                    <img src="https://picsum.photos/seed/webdev/800/600" alt="Web Development" className="rounded-lg shadow-2xl" />
                </ScrollReveal>
                <ScrollReveal delay={200}>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Crafting <span className="gradient-text">digital experiences</span></h2>
                    <p className="mb-4 text-slate-300">Our team specializes in creating websites that adapt seamlessly to all devices, ensuring an optimal user experience across desktops, tablets, and smartphones.</p>
                    <div className="space-y-4 mt-6">
                        <div className="bg-slate-800/50 p-4 rounded-lg"><strong>Modern Frameworks:</strong> We leverage the latest Solutions such as React, Angular, and Vue.js to build fast, efficient, and interactive web applications.</div>
                        <div className="bg-slate-800/50 p-4 rounded-lg"><strong>e-Commerce Solutions:</strong> We develop robust e-commerce platforms that drive sales and enhance customer engagement.</div>
                        <div className="bg-slate-800/50 p-4 rounded-lg"><strong>24 × 7 Support:</strong> IAT Solutions is committed to your success with round-the-clock support.</div>
                    </div>
                </ScrollReveal>
            </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-24 bg-slate-950">
        <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white">We are here to grow your</h2>
                <h3 className="text-4xl md:text-5xl font-extrabold gradient-text">business exponentially</h3>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {ALL_SERVICES.slice(0, 8).map((service, index) => (
                    <ScrollReveal key={service.slug} delay={index * 100}>
                        <FlipCard service={service} />
                    </ScrollReveal>
                ))}
            </div>
            <ScrollReveal className="text-center mt-12">
              <Link to="/services" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg transform hover:scale-105">
                View All Services
              </Link>
            </ScrollReveal>
        </div>
      </section>

      {/* Development Process Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
            <ScrollReveal className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white">From <span className="gradient-text">concept to reality</span></h2>
                <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">Our streamlined development process ensures quality and efficiency at every stage.</p>
            </ScrollReveal>
            <div className="relative">
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-700 -translate-y-1/2"></div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    {DEVELOPMENT_PROCESS.map((step, index) => (
                        <ScrollReveal key={step.step} delay={index * 150} className="relative text-center">
                            <div className="relative z-10">
                                <div className="mx-auto w-20 h-20 rounded-full bg-slate-800 border-4 border-slate-700 flex items-center justify-center mb-4 transition-colors duration-300 group-hover:border-cyan-500">
                                    <span className="text-3xl font-bold gradient-text">{step.step}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                <p className="text-slate-400">{step.description}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* Contact Snippet */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
          <div className="container mx-auto px-6 text-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
              <p className="max-w-3xl mx-auto text-slate-200 mb-8">Please feel free to contact us. IAT Solutions is committed to your success with round-the-clock support. Our dedicated team is available 24 x 7 to assist with any inquiries or issues, ensuring uninterrupted service and prompt resolution.</p>
              <div className="flex flex-wrap justify-center items-center gap-8 text-white">
                <div className="flex items-center">
                  <PhoneIcon className="w-6 h-6 mr-2"/>
                  <span>Call for Immediate Support: +91 98407 14044</span>
                </div>
                <div className="flex items-center">
                  <EmailIcon className="w-6 h-6 mr-2"/>
                  <span>Email: contact@iatsolutions.co</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
      </section>

    </div>
  );
};

export default HomePage;
