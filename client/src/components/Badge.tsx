import React from 'react';

interface IBadgeProps {
    category: 'harmful' | 'questionable' | 'safe';
}

const Badge: React.FC<IBadgeProps> = ({ category }) => {
    const badgeStyles = {
        harmful: 'bg-red-500 text-white',
        questionable: 'bg-yellow-500 text-white',
        safe: 'bg-green-500 text-white',
    };

    return (
        <span className={`px-3 py-1 rounded-full font-semibold text-sm ${badgeStyles[category]}`}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>
    );
};

export default Badge;
