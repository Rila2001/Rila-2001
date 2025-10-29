
import React from 'react';
import { Link } from 'react-router-dom';
import { PhoneIcon, EmailIcon, LocationMarkerIcon } from './Icons';

const Footer = () => {
    const quickLinks = [
        { name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }, { name: 'Services', path: '/services' },
        { name: 'Our Products', path: '/products' }, { name: 'Careers', path: '/careers' }, { name: 'Contact', path: '/contact' }
    ];

    const quickServices = [
        { name: 'Web App Development', path: '/services/web-application-development' },
        { name: 'Professional Consulting', path: '/services/professional-consulting' },
        { name: 'Managed IT Services', path: '/services/managed-it-services' },
        { name: 'Mobile App Development', path: '/services/mobile-application-development' }
    ];

  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">IAT <span className="gradient-text">Solutions</span></h3>
            <p className="max-w-xs">IAT Solutions is committed to your success with round-the-clock support. Our dedicated team is available 24 x 7.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map(link => (
                <li key={link.name}><Link to={link.path} className="hover:text-cyan-400 transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Services</h4>
            <ul className="space-y-2">
              {quickServices.map(link => (
                <li key={link.name}><Link to={link.path} className="hover:text-cyan-400 transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start"><PhoneIcon className="w-5 h-5 mr-3 mt-1 text-cyan-400 flex-shrink-0" /> +91 98407 14044</li>
              <li className="flex items-start"><EmailIcon className="w-5 h-5 mr-3 mt-1 text-cyan-400 flex-shrink-0" /> contact@iatsolutions.co</li>
              <li className="flex items-start"><LocationMarkerIcon className="w-5 h-5 mr-3 mt-1 text-cyan-400 flex-shrink-0" /> Head Office: II Floor, B-22, Industrial Estate, Guindy, Chennai 600032, India</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} – Ibhan Agile Talent Solutions Private Limited</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
