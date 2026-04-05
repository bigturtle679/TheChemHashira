import React, { useState, useEffect } from 'react';
import axios from 'axios';
import communityImage from '../assets/images/about.png';

interface Post {
  _id: string;
  title: string;
  content: string;
  user: { username: string };
  createdAt: string;
}

const Community: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get('/api/community');
        setPosts(data);
      } catch (err) {
        setError('Could not fetch posts.');
      }
    };
    fetchPosts();
  }, []);

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
        setError('You must be logged in to post.');
        return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      };
      const { data } = await axios.post('/api/community', { title, content }, config);
      setPosts([data, ...posts]);
      setTitle('');
      setContent('');
    } catch (err) {
      setError('Failed to create post.');
    }
  };

  return (
    <div className="bg-neutral min-h-screen">
      <div className="container mx-auto p-4">
        <div className="flex justify-center mb-4">
          <img src={communityImage} alt="Community" className="w-1/2 h-auto rounded-lg shadow-lg" />
        </div>
        <h1 className="text-3xl font-bold text-primary mb-4 text-center">ChemHashira Community</h1>
        {error && <p className="text-red-500 bg-red-100 p-3 rounded mb-4">{error}</p>}
        
        {token && (
          <form onSubmit={submitHandler} className="mb-8 bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-primary mb-4">Create a New Post</h2>
            <div className="mb-4">
              <label htmlFor="title" className="block text-text font-bold mb-2">Title</label>
              <input 
                type="text" 
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>
            <div className="mb-4">
              <label htmlFor="content" className="block text-text font-bold mb-2">Content</label>
              <textarea 
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                rows={4}
                required
              ></textarea>
            </div>
            <button type="submit" className="bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-accent transition duration-300">
              Submit Post
            </button>
          </form>
        )}

        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post._id} className="bg-white p-6 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold text-primary">{post.title}</h2>
              <p className="text-sm text-gray-500 mb-2">
                By {post.user.username} on {new Date(post.createdAt).toLocaleDateString()}
              </p>
              <p className="text-text">{post.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
