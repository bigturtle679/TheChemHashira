import React from 'react';
import ScannerForm from '../components/ScannerForm';
import homeImage from '../assets/images/Scientist working in lab.png';

const Home: React.FC = () => {
  return (
    <div className="bg-neutral min-h-screen">
      <div className="container mx-auto p-4">
        <div className="text-center my-8">
          <h1 className="text-4xl font-bold text-primary">TheChemHashira</h1>
          <p className="text-lg text-text mt-2">Detect and classify chemicals to ensure your safety.</p>
        </div>
        <div className="flex justify-center items-center">
          <div className="w-1/2">
            <ScannerForm />
          </div>
          <div className="w-1/2">
            <img src={homeImage} alt="Scientist working in a lab" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
