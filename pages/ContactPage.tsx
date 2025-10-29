
import React from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { PhoneIcon, EmailIcon, LocationMarkerIcon } from '../components/Icons';

const ContactPage = () => {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="We're here to help and answer any question you might have. We look forward to hearing from you."
      />
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            
            <ScrollReveal>
              <h3 className="text-3xl font-bold text-white mb-6">Get in Touch</h3>
              <form>
                  <div className="grid grid-cols-1 gap-4 mb-4">
                      <input type="text" placeholder="Your Name" className="bg-slate-800 border-slate-700 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"/>
                      <input type="email" placeholder="Your Email" className="bg-slate-800 border-slate-700 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"/>
                      <input type="tel" placeholder="Your Contact Number" className="bg-slate-800 border-slate-700 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"/>
                      <textarea placeholder="Your Message" rows={5} className="bg-slate-800 border-slate-700 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                  </div>
                  <div className="mb-6">
                      <label className="block text-sm font-medium text-slate-300 mb-2">Attach a file (optional)</label>
                      <input type="file" className="text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-500/10 file:text-cyan-300 hover:file:bg-cyan-500/20"/>
                  </div>
                  <button type="submit" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 w-full md:w-auto">
                      Send Message
                  </button>
              </form>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <h3 className="text-3xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <PhoneIcon className="w-8 h-8 mr-4 mt-1 text-cyan-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl text-white font-semibold">Phone</h4>
                    <p className="text-slate-300">+91 98407 14044</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <EmailIcon className="w-8 h-8 mr-4 mt-1 text-cyan-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl text-white font-semibold">Email</h4>
                    <p className="text-slate-300">contact@iatsolutions.co</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <LocationMarkerIcon className="w-8 h-8 mr-4 mt-1 text-cyan-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl text-white font-semibold">Head Office</h4>
                    <p className="text-slate-300">II Floor, B-22, Industrial Estate, Guindy, Chennai 600032, India</p>
                  </div>
                </div>
                 <div className="flex items-start">
                  <LocationMarkerIcon className="w-8 h-8 mr-4 mt-1 text-cyan-400 flex-shrink-0" />
                  <div>
                    <h4 className="text-xl text-white font-semibold">Branch Office</h4>
                    <p className="text-slate-300">Dhwarco Business Center, 21-B, 5th Cross St, South Phase, Thiru Vi Ka Industrial Estate, Guindy, Chennai-600032</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
      <section>
        <div className="grid md:grid-cols-2">
            <div className="h-80 bg-slate-800 flex items-center justify-center text-white font-bold text-2xl">
                Map Placeholder: Head Office
            </div>
            <div className="h-80 bg-slate-700 flex items-center justify-center text-white font-bold text-2xl">
                Map Placeholder: Branch Office
            </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
