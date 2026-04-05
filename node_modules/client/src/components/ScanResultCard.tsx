import React from 'react';
import Badge from './Badge';
import RiskMeter from './RiskMeter';

interface IScanResultCardProps {
    result: {
        result: 'harmful' | 'questionable' | 'safe';
        message: string;
        chemical: {
            name: string;
            effects: string;
            severity: string;
            typical_uses: string[];
            source_url: string;
        };
    };
}

const ScanResultCard: React.FC<IScanResultCardProps> = ({ result }) => {
    const { chemical, message } = result;

    const cardColor = {
        harmful: 'border-red-500',
        questionable: 'border-yellow-500',
        safe: 'border-green-500',
    }[result.result];

    return (
        <div className={`bg-white p-6 rounded-lg shadow-lg border-l-4 ${cardColor}`}>
            <div className="flex justify-between items-start">
                <h2 className="text-3xl font-bold text-primary">{chemical.name}</h2>
                <Badge category={result.result} />
            </div>
            <p className="text-text mt-4">{message}</p>
            
            <div className="mt-6">
                <h3 className="text-xl font-semibold text-primary">Details:</h3>
                <ul className="list-disc list-inside mt-2 space-y-2 text-text">
                    <li><strong>Effects:</strong> {chemical.effects}</li>
                    <li><strong>Severity:</strong> {chemical.severity}</li>
                    <li><strong>Typical Uses:</strong> {chemical.typical_uses.join(', ')}</li>
                </ul>
            </div>

            <div className="mt-6">
                <h3 className="text-xl font-semibold text-primary">Risk Level:</h3>
                <RiskMeter severity={chemical.severity} />
            </div>

            {chemical.source_url && (
                 <div className="mt-6 text-sm">
                    <a href={chemical.source_url} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">
                        Learn more at PubChem
                    </a>
                </div>
            )}
        </div>
    );
};

export default ScanResultCard;
