import React, { useState } from 'react';
import axios from 'axios';
import contactImage from '../assets/images/womanapplyinglotion.png';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [responseMsg, setResponseMsg] = useState('');
  const [error, setError] = useState('');

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResponseMsg('');
    try {
      const { data } = await axios.post('/api/contact', { name, email, message });
      setResponseMsg(data.message);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: any) {
        if (err.response?.data?.message) {
            setError(err.response.data.message);
        } else {
            setError('Failed to send message. Please try again later.');
        }
    }
  };

  return (
    <div className="bg-neutral min-h-screen flex justify-center items-center">
      <div className="container mx-auto p-4 flex justify-center items-center">
        <div className="w-1/2">
          <img src={contactImage} alt="Contact Us" className="w-full h-auto rounded-lg shadow-lg" />
        </div>
        <div className="w-1/2 max-w-lg mx-auto bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-3xl font-bold text-primary mb-6 text-center">Contact Us</h1>
          {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
          {responseMsg && <p className="text-green-500 bg-green-100 p-3 rounded mb-4">{responseMsg}</p>}
          <form onSubmit={submitHandler}>
            <div className="mb-4">
              <label htmlFor="name" className="block text-text font-bold mb-2">Name</label>
              <input 
                type="text" 
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-text font-bold mb-2">Email</label>
              <input 
                type="email" 
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-text font-bold mb-2">Message</label>
              <textarea 
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                rows={5}
                required
              ></textarea>
            </div>
            <button type="submit" className="w-full bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-accent transition duration-300">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
