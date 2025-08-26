import React from 'react';
import { Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { coreServices, services } from '../constants/data';
import { CheckBadgeIcon, GlobeAltIcon, AcademicCapIcon, BoltIcon } from '@heroicons/react/24/outline';
import CoreServiceCard from '../components/CoreServiceCard';
import { seedImages } from '../constants/seed-images';

const HeroSection: React.FC = () => (
    <div className="relative bg-slate-800 text-white min-h-[500px] lg:h-[calc(100vh-116px)] max-h-[800px] flex items-center justify-center text-center">
        <div className="absolute inset-0 overflow-hidden">
            <img 
                src={seedImages.hero}
                alt="High-voltage electrical substation at dusk"
                className="w-full h-full object-cover"
                width="1920"
                height="1080"
                fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-slate-900/30"></div>
        </div>
        <PageWrapper className="relative z-10 py-0">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 text-white">
                    Powering Reliable Distribution
                </h1>
                <p className="text-lg md:text-xl text-slate-200 mb-8">
                    SaiMangalam engineers and manufactures high-performance transformers for utilities, industry, and renewable energy projects worldwide.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                    <Link to="/products" className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-transform duration-300 hover:scale-105 w-full sm:w-auto text-center">
                        Explore Our Products
                    </Link>
                    <Link to="/contact" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-slate-800 transition-colors duration-300 w-full sm:w-auto text-center">
                        Request a Quote
                    </Link>
                </div>
            </div>
        </PageWrapper>
    </div>
);

const WhatWeDoSection: React.FC = () => (
    <div className="bg-slate-50">
        <PageWrapper className="py-9 md:py-12 lg:py-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">What We Do</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                    Focused solutions in power distribution and renewable integration.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {coreServices.map((service) => (
                    <CoreServiceCard key={service.id} service={service} />
                ))}
            </div>
        </PageWrapper>
    </div>
);

const ServiceCard: React.FC<{ service: typeof services[0] }> = ({ service }) => (
  <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 flex flex-col items-start text-left hover:shadow-lg transition-shadow duration-300 motion-safe:hover:-translate-y-1">
    <div className="flex justify-center items-center h-12 w-12 rounded-full bg-blue-100 mb-4 shrink-0">
      {service.icon}
    </div>
    <h3 className="text-lg font-bold text-slate-800">{service.title}</h3>
    <p className="mt-2 text-slate-600 flex-grow">{service.description}</p>
    <Link 
      to={service.path}
      aria-label={`Learn more about ${service.title}`}
      className="mt-4 font-semibold text-blue-600 hover:underline flex items-center gap-1 group"
    >
      Learn more <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
    </Link>
  </div>
);

const ServicesSection: React.FC = () => (
    <div id="services" className="bg-white">
        <PageWrapper className="py-9 md:py-12 lg:py-16">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Services</h2>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
                    Lifecycle support from commissioning to overhaul.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service) => (
                    <ServiceCard key={service.id} service={service} />
                ))}
            </div>
        </PageWrapper>
    </div>
);

const WhyChooseUs: React.FC = () => {
    const features = [
        {
            icon: <CheckBadgeIcon className="h-10 w-10 text-blue-600" />,
            title: 'Certified Quality',
            description: 'Adhering to the highest international standards (ISO, CE, IEEE) for guaranteed performance.'
        },
        {
            icon: <GlobeAltIcon className="h-10 w-10 text-blue-600" />,
            title: 'Global Presence',
            description: 'Serving clients across continents with a robust supply chain and distribution network.'
        },
        {
            icon: <AcademicCapIcon className="h-10 w-10 text-blue-600" />,
            title: '35+ Years of Experience',
            description: 'Decades of industry leadership and technological innovation in transformer manufacturing.'
        },
        {
            icon: <BoltIcon className="h-10 w-10 text-blue-600" />,
            title: 'Custom Solutions',
            description: 'Engineering expertise to design and build transformers tailored to your unique specifications.'
        }
    ];

    return (
         <div className="bg-slate-50">
            <PageWrapper className="py-9 md:py-12 lg:py-16">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Why Choose SaiMangalam?</h2>
                        <p className="mt-4 max-w-2xl text-lg text-slate-600">
                            We are the trusted partner for industries that demand reliability and performance. Our commitment to quality, innovation, and customer satisfaction sets us apart.
                        </p>
                        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {features.slice(0,4).map((feature, index) => (
                                <div key={index} className="flex items-start">
                                    <div className="flex justify-center items-center h-12 w-12 rounded-full bg-blue-100 shrink-0">
                                       {feature.icon}
                                    </div>
                                    <div className="ml-4">
                                        <h3 className="text-lg font-bold text-slate-800">{feature.title}</h3>
                                        <p className="mt-1 text-slate-600">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hidden lg:block">
                        <img src={seedImages.qualityLab} alt="Quality control lab with high-voltage testing equipment" className="rounded-xl shadow-lg"/>
                    </div>
                </div>
            </PageWrapper>
        </div>
    );
};

const HomePage: React.FC = () => {
    return (
        <div>
            <HeroSection />
            <WhatWeDoSection />
            <ServicesSection />
            <WhyChooseUs />
        </div>
    );
};

export default HomePage;