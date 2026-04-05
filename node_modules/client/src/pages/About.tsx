import React from 'react';
import aboutImage from '../assets/images/about.png';

const About: React.FC = () => {
  return (
    <div className="bg-neutral min-h-screen">
      <div className="container mx-auto p-4">
        <div className="flex justify-center mb-4">
          <img src={aboutImage} alt="About Us" className="w-1/2 h-auto rounded-lg shadow-lg" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-4 text-center">About Us</h1>
        <div className="space-y-4 text-text max-w-3xl mx-auto">
          <p>
            TheChemHashira is a tool designed to help you understand the chemicals you come into contact with every day. Our mission is to provide clear, accessible information about the potential risks associated with various chemicals and to promote the use of safer alternatives.
          </p>
          <p>
            We believe that everyone has the right to know what's in their products and how it might affect their health. By simply entering a chemical name and quantity, you can get an instant classification of its potential harm.
          </p>
          <h2 className="text-2xl font-bold text-primary mt-6">Benefits of Avoiding Harmful Chemicals</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Reduced risk of chronic diseases</li>
            <li>Improved indoor air quality</li>
            <li>Protection of the environment</li>
            <li>Safer products for you and your family</li>
          </ul>

          <h2 className="text-2xl font-bold text-primary mt-8">Safe Chemical Handling</h2>
          <p>
            Chemicals are an integral part of daily life, but it's crucial to handle them safely. Here are some general principles:
          </p>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li><strong>Read and Follow Labels:</strong> Always read and follow the instructions on the product label.</li>
            <li><strong>Never Mix Chemicals:</strong> Mixing chemicals like bleach and ammonia can create toxic gases.</li>
            <li><strong>Ensure Proper Ventilation:</strong> Use chemicals in well-ventilated areas to avoid inhaling fumes.</li>
            <li><strong>Wear Protective Equipment:</strong> Use gloves, goggles, and masks when recommended.</li>
            <li><strong>Store Safely:</strong> Keep chemicals in their original containers, out of reach of children and pets, and away from food and heat.</li>
            <li><strong>Dispose of Properly:</strong> Follow label instructions for disposal and use local hazardous waste programs.</li>
          </ul>
          <p className="mt-4">
            For more detailed information, please visit the <a href="https://www.betterhealth.vic.gov.au/health/healthyliving/household-chemicals-safety-tips" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">Better Health Channel</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
