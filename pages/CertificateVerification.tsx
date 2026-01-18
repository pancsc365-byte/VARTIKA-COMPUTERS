import React, { useState } from 'react';
import { useApp } from '../context';
import { Search, Award, Calendar, CheckCircle } from 'lucide-react';
import { Certificate, Student } from '../types';

export const CertificateVerification: React.FC = () => {
  const { certificates, students } = useApp();
  const [searchNo, setSearchNo] = useState('');
  const [result, setResult] = useState<{ cert: Certificate, student: Student } | null>(null);
  const [error, setError] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const cert = certificates.find(c => c.certNo === searchNo.trim());
    if (cert) {
      const student = students.find(s => s.id === cert.studentId);
      if (student) {
        setResult({ cert, student });
        return;
      }
    }
    setError('Certificate Record Not Found. Please check the Certificate Number.');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">Certificate Verification</h1>
          <p className="text-slate-600">Enter your Certificate Number to verify details</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 no-print">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              className="flex-grow border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter Certificate No. (e.g. CERT-123...)"
              value={searchNo}
              onChange={(e) => setSearchNo(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 transition flex items-center justify-center"
            >
              <Search className="mr-2" size={20} /> Verify
            </button>
          </form>
          {error && <p className="text-red-500 mt-4 text-center font-medium">{error}</p>}
        </div>

        {result && (
          <div className="bg-white border-4 border-double border-indigo-200 rounded-lg p-8 shadow-xl relative overflow-hidden print:border-4 print:shadow-none">
             {/* Certificate Watermarkish bg */}
             <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                <Award size={300} />
             </div>

             <div className="relative z-10 text-center">
                <div className="mb-6">
                   <h2 className="text-3xl font-serif font-bold text-indigo-900 uppercase tracking-widest">Certificate of Completion</h2>
                   <p className="text-orange-500 font-semibold mt-2">Vartika Computer Education</p>
                </div>

                <div className="my-8 space-y-4">
                   <p className="text-lg text-slate-600">This is to certify that</p>
                   <h3 className="text-3xl font-bold text-slate-800 font-serif border-b-2 border-slate-200 inline-block pb-1 px-4">{result.student.name}</h3>
                   <p className="text-slate-600">Son/Daughter of <strong>{result.student.fatherName}</strong></p>
                   <p className="text-slate-600">has successfully completed the course</p>
                   <h3 className="text-2xl font-bold text-indigo-700">{result.cert.courseName}</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-indigo-50 p-6 rounded-lg my-8 text-sm">
                   <div>
                      <p className="text-slate-500 uppercase text-xs">From Date</p>
                      <p className="font-bold">{result.cert.fromDate}</p>
                   </div>
                   <div>
                      <p className="text-slate-500 uppercase text-xs">To Date</p>
                      <p className="font-bold">{result.cert.tillDate}</p>
                   </div>
                   <div>
                      <p className="text-slate-500 uppercase text-xs">Grade</p>
                      <p className="font-bold text-lg text-green-600">{result.cert.grade}</p>
                   </div>
                   <div>
                      <p className="text-slate-500 uppercase text-xs">Marks</p>
                      <p className="font-bold">{result.cert.marks}</p>
                   </div>
                </div>

                <div className="flex justify-between items-end mt-12 pt-8 border-t border-slate-200">
                   <div className="text-center">
                      <p className="text-xs text-slate-400 mb-1">{result.cert.issueDate}</p>
                      <p className="font-bold text-slate-700 text-sm">Issue Date</p>
                   </div>
                   <div className="flex flex-col items-center">
                      <div className="w-20 h-20 mb-2 bg-green-100 rounded-full flex items-center justify-center text-green-600 border-2 border-green-200">
                         <CheckCircle size={40} />
                      </div>
                      <span className="text-xs font-bold text-green-700 uppercase tracking-wide">Verified</span>
                   </div>
                   <div className="text-center">
                      <div className="w-32 h-10 border-b border-slate-400 mb-2"></div>
                      <p className="font-bold text-slate-700 text-sm">Director Signature</p>
                   </div>
                </div>
             </div>
             
             <button onClick={() => window.print()} className="mt-8 mx-auto flex items-center text-indigo-600 hover:underline no-print">
               <span className="mr-2">🖨️</span> Print Certificate
             </button>
          </div>
        )}
      </div>
    </div>
  );
};