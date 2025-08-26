import React from 'react';
import { Link } from 'react-router-dom';
import { CoreService } from '../types';
import { ChevronRightIcon } from '@heroicons/react/24/solid';

interface CoreServiceCardProps {
  service: CoreService;
}

const CoreServiceCard: React.FC<CoreServiceCardProps> = ({ service }) => {
  return (
    <div className="group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-300 flex flex-col motion-safe:hover:-translate-y-1">
      <div className="h-48 w-full overflow-hidden rounded-t-xl">
        <img
          src={service.imageUrl}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800">
          <Link to={service.learnMoreUrl} className="hover:underline focus:outline-none">
            <span className="absolute inset-0" aria-hidden="true"></span>
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 text-slate-600 flex-grow">{service.description}</p>
        <ul className="mt-4 space-y-2 text-sm text-slate-500">
          {service.details.map((detail, index) => (
            <li key={index} className="flex items-start">
              <ChevronRightIcon className="h-5 w-5 text-blue-500 mr-2 shrink-0 mt-px" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap gap-4 items-center justify-between">
          <p className="font-semibold text-blue-600 flex items-center gap-1">
            Learn more <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </p>
          {service.viewSpecsUrl && (
            <Link
              to={service.viewSpecsUrl}
              onClick={(e) => e.stopPropagation()} // Prevent parent link from firing
              className="relative z-10 text-sm font-medium text-slate-600 hover:text-blue-600 hover:underline"
            >
              View specs &rarr;
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoreServiceCard;
