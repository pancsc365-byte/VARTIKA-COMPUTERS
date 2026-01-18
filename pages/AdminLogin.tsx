import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

export const AdminLogin: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'Bhanuadmin' && password === 'Bhanuadmin@1994') {
      localStorage.setItem('isAdminAuth', 'true');
      navigate('/admin');
    } else {
      setError('Invalid Credentials');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-sm">
        <div className="text-center mb-6">
          <Shield size={48} className="mx-auto text-slate-900 mb-2" />
          <h2 className="text-xl font-bold text-slate-800">Admin Access</h2>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          {error && <p className="text-red-500 text-xs text-center">{error}</p>}
          <input 
            type="text" 
            placeholder="Username" 
            className="w-full border p-2 rounded"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="w-full border p-2 rounded"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button type="submit" className="w-full bg-slate-900 text-white py-2 rounded hover:bg-slate-800">Login</button>
        </form>
      </div>
    </div>
  );
};