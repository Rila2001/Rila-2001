
import React, { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ScrollReveal from '../components/ScrollReveal';
import { JOBS } from '../constants';

const ApplyModal: React.FC<{ jobTitle: string; onClose: () => void }> = ({ jobTitle, onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-800 rounded-lg p-8 w-full max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">&times;</button>
                <h3 className="text-2xl font-bold text-white mb-2">Apply for {jobTitle}</h3>
                <p className="text-slate-400 mb-6">Fill out the form below to submit your application.</p>
                <form>
                    <div className="grid grid-cols-1 gap-4">
                        <input type="text" placeholder="Your Name" className="bg-slate-700 border-slate-600 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"/>
                        <input type="email" placeholder="Your Email" className="bg-slate-700 border-slate-600 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"/>
                        <input type="tel" placeholder="Your Contact Number" className="bg-slate-700 border-slate-600 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"/>
                        <textarea placeholder="Your Message" rows={4} className="bg-slate-700 border-slate-600 rounded-md p-3 text-white w-full focus:ring-cyan-500 focus:border-cyan-500"></textarea>
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">Upload your CV</label>
                            <input type="file" className="text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-cyan-500/10 file:text-cyan-300 hover:file:bg-cyan-500/20"/>
                        </div>
                        <button type="submit" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 w-full">
                            Submit Application
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const CareersPage = () => {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  return (
    <div>
      {selectedJob && <ApplyModal jobTitle={selectedJob} onClose={() => setSelectedJob(null)} />}
      <PageHeader
        title="Join Our Team"
        subtitle="Work with innovators shaping the future of IT."
      />
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {JOBS.map((job, index) => (
              <ScrollReveal key={job.title} delay={index * 100}>
                <div className="bg-slate-800/50 rounded-lg p-6 md:flex justify-between items-center transition-colors hover:bg-slate-800">
                    <div>
                        <h3 className="text-2xl font-bold text-white">{job.title}</h3>
                        <p className="text-slate-400 mb-3 md:mb-0">{job.location}</p>
                        <p className="text-slate-300 mt-2">{job.description}</p>
                    </div>
                    <div className="mt-4 md:mt-0 md:ml-6 flex-shrink-0">
                        <button onClick={() => setSelectedJob(job.title)} className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300">
                            Apply Now
                        </button>
                    </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
