
import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { jobOpenings } from '../constants/data';
import { MapPinIcon, BuildingOffice2Icon } from '@heroicons/react/24/solid';
import { seedImages } from '../constants/seed-images';

const CareersPage: React.FC = () => {
    return (
        <div>
            <div className="relative bg-slate-800 text-white py-24 text-center">
                <img src={seedImages.careersHero} alt="Team of engineers collaborating in a modern office" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-slate-900 opacity-60"></div>
                <PageWrapper className="py-0 relative z-10">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Join Our Team</h1>
                    <p className="mt-6 text-xl text-slate-100 max-w-3xl mx-auto">
                        Be a part of a dynamic and innovative company that's shaping the future of energy. Explore our open positions and grow with us.
                    </p>
                </PageWrapper>
            </div>

            <PageWrapper>
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Current Openings</h2>
                <div className="space-y-6">
                    {jobOpenings.map((job, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
                           <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl font-bold text-blue-600">{job.title}</h3>
                                    <div className="flex items-center space-x-4 mt-2 text-slate-500">
                                        <span className="flex items-center"><BuildingOffice2Icon className="h-5 w-5 mr-1"/> {job.department}</span>
                                        <span className="flex items-center"><MapPinIcon className="h-5 w-5 mr-1"/> {job.location}</span>
                                    </div>
                                    <p className="mt-4 text-slate-600">{job.description}</p>
                                </div>
                                <button className="mt-2 bg-slate-200 text-slate-800 font-semibold px-6 py-2 rounded-lg hover:bg-slate-300 transition-colors duration-300 whitespace-nowrap">
                                    Apply Now
                                </button>
                           </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 bg-slate-50 p-12 rounded-lg">
                    <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Apply Here</h2>
                    <form className="max-w-2xl mx-auto space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
                            <input type="text" id="name" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                         <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
                            <input type="email" id="email" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                         <div>
                            <label htmlFor="position" className="block text-sm font-medium text-slate-700">Position Applied For</label>
                            <input type="text" id="position" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label htmlFor="resume" className="block text-sm font-medium text-slate-700">Upload Resume (PDF)</label>
                            <input type="file" id="resume" accept=".pdf" className="mt-1 block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"/>
                        </div>
                        <div className="text-center">
                            <button type="submit" className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                                Submit Application
                            </button>
                        </div>
                    </form>
                </div>
            </PageWrapper>
        </div>
    );
};

export default CareersPage;