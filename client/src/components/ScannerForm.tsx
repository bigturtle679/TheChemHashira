import React, { useState } from 'react';
import axios from 'axios';
import ScanResultCard from './ScanResultCard';

interface IScanResult {
    result: 'harmful' | 'questionable' | 'safe';
    message: string;
    chemical: any;
}

const ScannerForm: React.FC = () => {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [result, setResult] = useState<IScanResult | null>(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const submitHandler = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setResult(null);
        setLoading(true);
        try {
            const { data } = await axios.post('/api/scan', { name, quantity: Number(quantity) });
            setResult(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'An error occurred during the scan.');
        }
        setLoading(false);
    };

    return (
        <div className="max-w-xl mx-auto">
            <form onSubmit={submitHandler} className="bg-white p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-primary mb-6 text-center">Scan a Chemical</h2>
                {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
                <div className="mb-4">
                    <label htmlFor="name" className="block text-text font-bold mb-2">Chemical Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="e.g., Formaldehyde"
                        required
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="quantity" className="block text-text font-bold mb-2">Quantity (mg)</label>
                    <input
                        type="number"
                        id="quantity"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                        placeholder="e.g., 10"
                        required
                    />
                </div>
                <button type="submit" className="w-full bg-secondary text-white font-bold py-3 px-4 rounded-lg hover:bg-accent transition duration-300 flex items-center justify-center">
                    {loading ? (
                        <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : 'Scan Now'}
                </button>
            </form>

            {result && (
                <div className="mt-8">
                    <ScanResultCard result={result} />
                </div>
            )}
        </div>
    );
};

export default ScannerForm;
