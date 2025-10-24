
import React from 'react';

interface FunFactCardProps {
    fact: string | null;
    isLoading: boolean;
    className?: string;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex items-center space-x-2">
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        <span className="text-gray-400">Memuat fakta menarik...</span>
    </div>
);

export const FunFactCard: React.FC<FunFactCardProps> = ({ fact, isLoading, className = '' }) => {
    return (
        <div className={`bg-gray-800/50 border border-gray-700 rounded-2xl p-5 min-h-[120px] flex flex-col justify-center ${className}`}>
             <h3 className="text-lg font-semibold text-gray-300 mb-3 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                Pada Hari Kelahiranmu...
            </h3>
            <div className="text-gray-200">
                {isLoading && <LoadingSpinner />}
                {!isLoading && fact && <p>{fact}</p>}
            </div>
        </div>
    );
};
