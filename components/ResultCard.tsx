
import React from 'react';

interface ResultCardProps {
    label: string;
    value: string;
    className?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ label, value, className = '' }) => {
    return (
        <div className={`bg-gray-800/50 border border-gray-700 rounded-2xl p-5 text-center flex flex-col justify-center ${className}`}>
            <p className="text-sm font-medium text-gray-400">{label}</p>
            <p className="text-3xl font-bold text-gray-100 mt-1">
                {value}
            </p>
        </div>
    );
};
