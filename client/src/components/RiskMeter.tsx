import React from 'react';

interface IRiskMeterProps {
    severity: string;
}

const RiskMeter: React.FC<IRiskMeterProps> = ({ severity }) => {
    const severityLevels: { [key: string]: { level: number; color: string; } } = {
        'Low': { level: 1, color: 'bg-green-500' },
        'Medium': { level: 2, color: 'bg-yellow-500' },
        'High': { level: 3, color: 'bg-red-500' },
    };

    const { level, color } = severityLevels[severity] || { level: 0, color: 'bg-gray-300' };

    return (
        <div className="w-full bg-gray-200 rounded-full h-6 mt-2">
            <div 
                className={`h-6 rounded-full ${color} transition-all duration-500`}
                style={{ width: `${(level / 3) * 100}%` }}
            ></div>
        </div>
    );
};

export default RiskMeter;
