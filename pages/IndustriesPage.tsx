
import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { industries } from '../constants/data';

const IndustriesPage: React.FC = () => {
    return (
        <div>
            <div className="bg-slate-100 py-16 text-center">
                <PageWrapper className="py-0">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Industries We Serve</h1>
                    <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
                        Delivering specialized transformer solutions to power critical sectors around the globe.
                    </p>
                </PageWrapper>
            </div>
            <PageWrapper>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {industries.map((industry, index) => (
                        <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden group">
                             <div className="overflow-hidden h-64">
                                <img src={industry.imageUrl} alt={industry.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                            </div>
                            <div className="p-8">
                                <h2 className="text-2xl font-bold text-slate-800">{industry.name}</h2>
                                <p className="mt-4 text-slate-600">{industry.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </PageWrapper>
        </div>
    );
};

export default IndustriesPage;