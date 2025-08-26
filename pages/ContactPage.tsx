
import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/solid';
import { seedImages } from '../constants/seed-images';

const ContactPage: React.FC = () => {
    return (
        <div>
             <div className="bg-slate-100 py-16 text-center">
                <PageWrapper className="py-0">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Contact Us</h1>
                    <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
                        We're here to help. Reach out to us for sales inquiries, technical support, or any other questions.
                    </p>
                </PageWrapper>
            </div>
            <PageWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <div className="bg-white p-8 rounded-lg shadow-lg border border-slate-200">
                            <h2 className="text-2xl font-bold text-slate-800 mb-6">Send us a Message</h2>
                            <form className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                                    <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="John Doe" />
                                </div>
                                 <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                                    <input type="email" id="email" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="patilaayush262@gmail.com"/>
                                </div>
                                 <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Phone</label>
                                    <input type="tel" id="phone" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="+91 9881215798"/>
                                </div>
                                 <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                                    <textarea id="message" rows={5} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" placeholder="Your inquiry..."></textarea>
                                </div>
                                <div>
                                    <label htmlFor="file" className="block text-sm font-medium text-slate-700">Attach File (for RFQs)</label>
                                    <input type="file" id="file" className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
                                </div>
                                <div className="text-right">
                                     <button type="submit" className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                                        Send Message
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                    <div className="space-y-8">
                         <div className="bg-blue-50 p-6 rounded-lg">
                             <h3 className="text-xl font-bold text-slate-800">Contact Information</h3>
                             <ul className="mt-4 space-y-3 text-slate-600">
                                <li className="flex items-start">
                                    <MapPinIcon className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0"/>
                                    <span>
                                        <strong>Head Office:</strong><br/>
                                        123 Power Lane, Electra City, EC 54321
                                    </span>
                                </li>
                                <li className="flex items-center">
                                    <PhoneIcon className="h-6 w-6 text-blue-600 mr-3"/>
                                    <span>+91 9881215798</span>
                                </li>
                                <li className="flex items-center">
                                    <EnvelopeIcon className="h-6 w-6 text-blue-600 mr-3"/>
                                    <span>patilaayush262@gmail.com</span>
                                </li>
                             </ul>
                         </div>
                         <div>
                            <h3 className="text-xl font-bold text-slate-800">Our Location</h3>
                            <div className="mt-4 rounded-lg overflow-hidden shadow-md">
                                <img src={seedImages.contactMap} alt="Map showing the location of SaiMangalam Head Office" className="w-full h-auto object-cover"/>
                            </div>
                         </div>
                    </div>
                </div>
            </PageWrapper>
        </div>
    );
};

export default ContactPage;