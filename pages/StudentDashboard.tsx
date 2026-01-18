import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context';
import { Student } from '../types';
import { User, LogOut } from 'lucide-react';

export const StudentDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { getStudentById, courses } = useApp();
  const [student, setStudent] = useState<Student | undefined>(undefined);

  useEffect(() => {
    const id = localStorage.getItem('currentStudentId');
    if (!id) {
      navigate('/student-login');
      return;
    }
    const data = getStudentById(id);
    if (data) {
      setStudent(data);
    } else {
      navigate('/student-login');
    }
  }, [getStudentById, navigate]);

  if (!student) return null;

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Welcome, {student.name}</h1>
            <p className="text-sm text-slate-500">Reg No: {student.regNo}</p>
          </div>
          <button 
            onClick={() => { localStorage.removeItem('currentStudentId'); navigate('/'); }} 
            className="flex items-center text-red-600 hover:bg-red-50 px-3 py-2 rounded transition"
          >
            <LogOut size={18} className="mr-2" /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ID Card Display */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-lg font-bold mb-4 flex items-center"><User className="mr-2"/> Digital ID Card</h2>
            
            <div className="border-2 border-indigo-900 w-full max-w-[350px] mx-auto bg-white relative overflow-hidden shadow-xl">
              <div className="bg-indigo-900 text-white text-center py-3">
                <h2 className="text-base font-bold tracking-wide">VARTIKA COMPUTER EDUCATION</h2>
                <p className="text-[10px] opacity-80">Suiya Bazar, Near UCO Bank, BANKA-813106</p>
              </div>
              <div className="p-4 flex flex-col items-center relative">
                <img 
                  src={student.photoUrl || 'https://via.placeholder.com/150'} 
                  alt="Student" 
                  className="w-28 h-28 object-cover border-2 border-slate-200 mb-3 shadow-sm rounded-sm"
                />
                <h3 className="font-bold text-xl uppercase text-indigo-900 mb-0">{student.name}</h3>
                <span className="bg-orange-100 text-orange-800 text-xs px-2 py-0.5 rounded-full font-bold mb-4">STUDENT</span>
                
                <div className="w-full text-sm space-y-2 text-left px-4">
                  <div className="flex border-b border-dashed pb-1"><span className="w-24 font-semibold text-slate-500">Reg No:</span> <span className="font-mono font-bold">{student.regNo}</span></div>
                  <div className="flex border-b border-dashed pb-1"><span className="w-24 font-semibold text-slate-500">Father:</span> <span>{student.fatherName}</span></div>
                  <div className="flex border-b border-dashed pb-1"><span className="w-24 font-semibold text-slate-500">Course:</span> <span>{courses.find(c => c.id === student.courseId)?.name}</span></div>
                  <div className="flex border-b border-dashed pb-1"><span className="w-24 font-semibold text-slate-500">DOB:</span> <span>{student.dob}</span></div>
                  <div className="flex"><span className="w-24 font-semibold text-slate-500">Mobile:</span> <span>{student.mobile}</span></div>
                </div>
              </div>
              <div className="bg-orange-500 h-3 w-full mt-4"></div>
            </div>
            
            <div className="mt-6 text-center">
              <button 
                onClick={() => window.print()}
                className="bg-indigo-600 text-white px-4 py-2 rounded shadow hover:bg-indigo-700"
              >
                Download / Print ID Card
              </button>
            </div>
          </div>

          {/* Details Panel */}
          <div className="bg-white p-6 rounded-lg shadow">
             <h2 className="text-lg font-bold mb-4">Academic Details</h2>
             <div className="space-y-4">
               <div className="p-4 bg-indigo-50 rounded border border-indigo-100">
                 <p className="text-xs text-indigo-500 uppercase font-bold">Current Course</p>
                 <p className="text-lg font-bold text-indigo-900">{courses.find(c => c.id === student.courseId)?.name}</p>
                 <p className="text-sm text-slate-600 mt-1">{courses.find(c => c.id === student.courseId)?.description}</p>
               </div>
               
               <div className="p-4 bg-green-50 rounded border border-green-100">
                 <p className="text-xs text-green-600 uppercase font-bold">Admission Date</p>
                 <p className="text-lg font-bold text-green-900">{student.regDate}</p>
               </div>
               
               <div className="mt-6">
                 <h3 className="font-bold text-slate-700 mb-2">Notice Board</h3>
                 <p className="text-sm text-slate-500 italic">No new notices for you at the moment.</p>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};