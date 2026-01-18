import React, { useState } from 'react';
import { useApp } from '../context';
import { Clock, IndianRupee, MessageCircle } from 'lucide-react';

export const Courses: React.FC = () => {
  const { courses, addMessage } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string>('');
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });

  const handleJoinClick = (courseName: string) => {
    setSelectedCourse(courseName);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMessage({
      id: Date.now().toString(),
      name: formData.name,
      contact: formData.contact,
      subject: `Course Join Request: ${selectedCourse}`,
      message: formData.message,
      date: new Date().toISOString().split('T')[0],
      type: 'join_request',
      courseInterest: selectedCourse
    });
    alert('Request Sent Successfully! We will contact you soon.');
    setShowModal(false);
    setFormData({ name: '', contact: '', message: '' });
  };

  const handleWhatsAppInquiry = () => {
    const text = `Hello Vartika Computer Education, I am interested in the ${selectedCourse} course. My name is ${formData.name || '[Your Name]'}. ${formData.message}`;
    const url = `https://wa.me/919709280515?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Our Courses</h1>
          <p className="text-lg text-slate-600">Skill up with our comprehensive computer education programs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:-translate-y-1 transition duration-300">
              <div className="h-48 overflow-hidden relative group">
                <img src={course.image} alt={course.name} className="w-full h-full object-cover transition transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                   <span className="text-white font-bold text-lg">View Details</span>
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{course.name}</h3>
                <p className="text-slate-600 mb-4 flex-grow">{course.description}</p>
                
                <div className="flex items-center text-slate-500 mb-2">
                  <Clock size={18} className="mr-2 text-indigo-500" />
                  <span>Duration: {course.duration}</span>
                </div>
                <div className="flex items-center text-slate-500 mb-6">
                  <IndianRupee size={18} className="mr-2 text-indigo-500" />
                  <span>Fees: {course.fees}</span>
                </div>
                
                <button 
                  onClick={() => handleJoinClick(course.name)}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center"
                >
                  JOIN COURSE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Join Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4 text-slate-800">Join {selectedCourse}</h2>
            <p className="text-sm text-slate-500 mb-6">Fill this form to request admission or inquire via WhatsApp.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  required 
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Mobile Number</label>
                <input 
                  type="tel" 
                  required 
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  value={formData.contact}
                  onChange={e => setFormData({...formData, contact: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Message (Optional)</label>
                <textarea 
                  className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 border p-2"
                  rows={3}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>
              <div className="flex flex-col space-y-3 mt-6">
                <button 
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-md flex items-center justify-center"
                >
                  <MessageCircle size={18} className="mr-2" /> Inquire on WhatsApp
                </button>
                <div className="flex justify-between space-x-3">
                    <button 
                    type="button" 
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-2 text-slate-700 hover:bg-slate-100 rounded-md border border-slate-300"
                    >
                    Cancel
                    </button>
                    <button 
                    type="submit" 
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
                    >
                    Submit Form
                    </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};