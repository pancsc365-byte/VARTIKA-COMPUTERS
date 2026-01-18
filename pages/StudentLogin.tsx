import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context';
import { UserCircle } from 'lucide-react';

export const StudentLogin: React.FC = () => {
  const navigate = useNavigate();
  const { students } = useApp();
  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState(''); // Password is DOB (YYYY-MM-DD)
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const student = students.find(s => s.regNo === regNo);
    
    // Check Reg No and if DOB matches
    if (student && student.dob === password) {
      localStorage.setItem('currentStudentId', student.id);
      navigate('/student-portal');
    } else {
      setError('Invalid Registration Number or Date of Birth');
    }
  };

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center px-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <UserCircle size={64} className="mx-auto text-indigo-600 mb-4" />
          <h2 className="text-2xl font-bold text-slate-800">Student Portal</h2>
          <p className="text-slate-500 text-sm">Login to view ID Card & Certificates</p>
        </div>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm text-center">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Registration ID</label>
            <input 
              type="text" 
              required
              value={regNo}
              onChange={e => setRegNo(e.target.value)}
              className="w-full border-slate-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-3"
              placeholder="e.g. VCE/2023/001"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Date of Birth (Password)</label>
            <input 
              type="date" 
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full border-slate-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-3"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition"
          >
            Access Portal
          </button>
        </form>
      </div>
    </div>
  );
};