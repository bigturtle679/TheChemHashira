import React from 'react';
import naturalAlternativesImage from '../assets/images/greentea.png';

const alternatives = [
  {
    harmful: 'Bleach',
    alternative: 'Vinegar and Baking Soda',
    description: 'A powerful cleaning duo that can disinfect and cut through grease without harsh fumes.'
  },
  {
    harmful: 'Teflon Pans (PFOA)',
    alternative: 'Cast Iron or Stainless Steel Cookware',
    description: 'Durable and free of harmful non-stick coatings. Cast iron becomes naturally non-stick with seasoning.'
  },
  {
    harmful: 'Commercial Air Fresheners',
    alternative: 'Essential Oil Diffusers',
    description: 'Provide a natural fragrance without the phthalates and other synthetic chemicals found in many air fresheners.'
  },
  {
    harmful: 'Chemical Drain Cleaners',
    alternative: 'Baking Soda and Boiling Water',
    description: 'A simple, effective, and much safer way to clear minor clogs in your drains.'
  },
];

const NaturalAlternatives: React.FC = () => {
  return (
    <div className="bg-neutral min-h-screen">
      <div className="container mx-auto p-4">
        <div className="flex justify-center mb-4">
          <img src={naturalAlternativesImage} alt="Natural Alternatives" className="w-1/2 h-auto rounded-lg shadow-lg" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">Natural Alternatives</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {alternatives.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
              <h2 className="text-xl font-bold text-primary">Instead of <span className="text-red-500">{item.harmful}</span>...</h2>
              <h3 className="text-lg font-semibold text-secondary mt-2">Try: {item.alternative}</h3>
              <p className="text-text mt-2">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NaturalAlternatives;
