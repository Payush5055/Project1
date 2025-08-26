
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import { products } from '../constants/data';
import { ArrowDownTrayIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const ProductDetailPage: React.FC = () => {
    const { productId } = useParams<{ productId: string }>();
    const product = products.find(p => p.id === productId);

    if (!product) {
        return (
            <PageWrapper>
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Product not found</h1>
                    <Link to="/products" className="text-blue-600 hover:underline mt-4 inline-block">
                        &larr; Back to Products
                    </Link>
                </div>
            </PageWrapper>
        );
    }

    return (
        <div>
             <div className="bg-slate-50 py-8">
                <PageWrapper className="py-0">
                    <nav className="flex" aria-label="Breadcrumb">
                      <ol className="inline-flex items-center space-x-1 md:space-x-3">
                        <li className="inline-flex items-center">
                          <Link to="/products" className="inline-flex items-center text-sm font-medium text-slate-700 hover:text-blue-600">
                            Products
                          </Link>
                        </li>
                        <li>
                          <div className="flex items-center">
                            <ChevronRightIcon className="h-5 w-5 text-slate-400"/>
                            <span className="ml-1 text-sm font-medium text-slate-500 md:ml-2">{product.name}</span>
                          </div>
                        </li>
                      </ol>
                    </nav>
                </PageWrapper>
            </div>
            <PageWrapper>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div>
                        <img src={product.imageUrl} alt={product.name} className="w-full rounded-lg shadow-lg object-cover aspect-square"/>
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold text-slate-900">{product.name}</h1>
                        <p className="mt-4 text-lg text-slate-600">{product.shortDescription}</p>
                        
                        <div className="mt-8">
                            <h2 className="text-2xl font-semibold text-slate-800">Key Features</h2>
                            <ul className="mt-4 space-y-2 list-disc list-inside text-slate-600">
                                {product.features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ul>
                        </div>

                         <div className="mt-8">
                            <h2 className="text-2xl font-semibold text-slate-800">Applications</h2>
                            <div className="flex flex-wrap gap-2 mt-4">
                                {product.applications.map((app, index) => (
                                    <span key={index} className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">{app}</span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-10 flex space-x-4">
                             <Link to="/contact" className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                                Request a Quote
                            </Link>
                             <a href="#" className="flex items-center bg-slate-200 text-slate-800 font-semibold px-8 py-3 rounded-lg hover:bg-slate-300 transition-colors duration-300">
                                <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                                Download Datasheet
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-20">
                     <h2 className="text-3xl font-bold text-slate-900 text-center mb-8">Technical Specifications</h2>
                     <div className="max-w-4xl mx-auto overflow-x-auto">
                        <table className="min-w-full bg-white border border-slate-200 rounded-lg shadow">
                            <tbody>
                                {Object.entries(product.specifications).map(([key, value], index) => (
                                    <tr key={key} className={index % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                                        <td className="px-6 py-4 font-semibold text-slate-700 border-b border-slate-200">{key}</td>
                                        <td className="px-6 py-4 text-slate-600 border-b border-slate-200">{value}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </PageWrapper>
        </div>
    );
};

export default ProductDetailPage;