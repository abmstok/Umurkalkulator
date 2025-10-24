
import React from 'react';
import type { ZodiacSign } from '../types';

interface ZodiacCardProps {
    sign: ZodiacSign;
}

export const ZodiacCard: React.FC<ZodiacCardProps> = ({ sign }) => {
    return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-5 flex items-center space-x-4">
            <div className="text-5xl">{sign.symbol}</div>
            <div>
                <p className="text-sm font-medium text-gray-400">Zodiak</p>
                <p className="text-2xl font-bold text-gray-100">{sign.name}</p>
                <p className="text-xs text-gray-500">{sign.dateRange}</p>
            </div>
        </div>
    );
};
