import React from 'react';
import PageWrapper from '../components/PageWrapper';
import { resources } from '../constants/data';
import { ArrowDownTrayIcon, DocumentTextIcon, CheckBadgeIcon, BoltIcon } from '@heroicons/react/24/outline';

const getIcon = (type: string) => {
    switch(type) {
        case 'Catalog': return <BoltIcon className="h-8 w-8 text-blue-600" />;
        case 'Brochure': return <DocumentTextIcon className="h-8 w-8 text-blue-600" />;
        case 'Certificate': return <CheckBadgeIcon className="h-8 w-8 text-blue-600" />;
        case 'Manual': return <DocumentTextIcon className="h-8 w-8 text-blue-600" />;
        default: return <DocumentTextIcon className="h-8 w-8 text-blue-600" />;
    }
}

const ResourcesPage: React.FC = () => {
    return (
        <div>
            <div className="bg-slate-100 py-16 text-center">
                <PageWrapper className="py-0">
                    <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Downloads & Resources</h1>
                    <p className="mt-6 text-xl text-slate-600 max-w-3xl mx-auto">
                        Access our library of technical documents, product catalogs, and corporate certificates.
                    </p>
                </PageWrapper>
            </div>
            <PageWrapper>
                <div className="max-w-4xl mx-auto">
                    <ul className="space-y-4">
                        {resources.map((resource, index) => (
                            <li key={index} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 flex items-center justify-between hover:border-blue-500 transition-colors duration-300">
                                <div className="flex items-center">
                                    <div className="flex-shrink-0 mr-6">
                                        {getIcon(resource.type)}
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-semibold text-slate-800">{resource.title}</h2>
                                        <p className="text-sm text-slate-500">{resource.type}</p>
                                    </div>
                                </div>
                                <a href={resource.url} download className="flex items-center bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-300">
                                    <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                                    Download
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </PageWrapper>
        </div>
    );
};

export default ResourcesPage;