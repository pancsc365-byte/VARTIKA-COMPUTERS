import React, { useState } from 'react';
import { useApp } from '../context';
import { Student, Certificate, Course } from '../types';
import { UserPlus, FileText, Mail, Users, Trash2, Printer, Download, Save, Search, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { 
    students, addStudent, deleteStudent, courses, 
    certificates, addCertificate, messages 
  } = useApp();
  
  const [activeTab, setActiveTab] = useState<'admission' | 'students' | 'certificates' | 'inbox'>('admission');
  
  // Admission Form State
  const [admissionForm, setAdmissionForm] = useState<Partial<Student>>({
    qualification: 'Matric'
  });
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [signPreview, setSignPreview] = useState<string>('');

  // Certificate Form State
  const [certForm, setCertForm] = useState<Partial<Certificate>>({});
  const [selectedStudentForCert, setSelectedStudentForCert] = useState<Student | null>(null);

  const handleLogout = () => {
    // Clear admin authentication session
    localStorage.removeItem('isAdminAuth');
    // Redirect to home page
    navigate('/');
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'photo' | 'sign') => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      if (type === 'photo') {
        setPhotoPreview(url);
        setAdmissionForm(prev => ({ ...prev, photoUrl: url }));
      } else {
        setSignPreview(url);
        setAdmissionForm(prev => ({ ...prev, signatureUrl: url }));
      }
    }
  };

  const submitAdmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (!admissionForm.name || !admissionForm.regNo) return alert("Required fields missing");
    
    const newStudent: Student = {
      id: Date.now().toString(),
      regNo: admissionForm.regNo!,
      regDate: admissionForm.regDate || new Date().toISOString().split('T')[0],
      name: admissionForm.name!,
      fatherName: admissionForm.fatherName || '',
      dob: admissionForm.dob || '',
      qualification: admissionForm.qualification || 'Matric',
      otherQualification: admissionForm.otherQualification,
      courseId: admissionForm.courseId || courses[0].id,
      mobile: admissionForm.mobile || '',
      email: admissionForm.email || '',
      address: admissionForm.address || '',
      photoUrl: photoPreview,
      signatureUrl: signPreview
    };

    addStudent(newStudent);
    alert("Student Admitted Successfully!");
    setAdmissionForm({ qualification: 'Matric' });
    setPhotoPreview('');
    setSignPreview('');
    setActiveTab('students');
  };

  const handleStudentSelectForCert = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const studentId = e.target.value;
    const student = students.find(s => s.id === studentId);
    if (student) {
      setSelectedStudentForCert(student);
      setCertForm(prev => ({
        ...prev,
        studentId: student.id,
        courseName: courses.find(c => c.id === student.courseId)?.name || 'Unknown',
        // Auto-fill dates based on course duration (approx logic)
        fromDate: student.regDate,
      }));
    } else {
      setSelectedStudentForCert(null);
      setCertForm({});
    }
  };

  const submitCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForCert) return alert("Please select a student first");

    const newCert: Certificate = {
      certNo: certForm.certNo || `CERT-${Date.now()}`,
      studentId: selectedStudentForCert.id,
      courseName: certForm.courseName || 'Unknown Course',
      fromDate: certForm.fromDate || '',
      tillDate: certForm.tillDate || '',
      marks: certForm.marks || '0',
      grade: certForm.grade || 'C',
      issueDate: new Date().toISOString().split('T')[0]
    };
    addCertificate(newCert);
    alert("Certificate Generated!");
    setCertForm({});
    setSelectedStudentForCert(null);
  };

  // Helper component for printing
  const PrintButton = () => (
    <button onClick={() => window.print()} className="flex items-center text-indigo-600 hover:text-indigo-800">
      <Printer size={16} className="mr-1" /> Print
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="bg-indigo-900 text-white w-full md:w-64 flex-shrink-0 no-print z-20">
        <div className="p-6 border-b border-indigo-800">
          <h2 className="text-xl font-bold">Admin Panel</h2>
          <p className="text-xs text-indigo-300 mt-1">Vartika Computer Education</p>
        </div>
        <nav className="p-4 space-y-2">
          <button onClick={() => setActiveTab('admission')} className={`w-full flex items-center p-3 rounded transition ${activeTab === 'admission' ? 'bg-indigo-700' : 'hover:bg-indigo-800'}`}>
            <UserPlus size={20} className="mr-3" /> New Admission
          </button>
          <button onClick={() => setActiveTab('students')} className={`w-full flex items-center p-3 rounded transition ${activeTab === 'students' ? 'bg-indigo-700' : 'hover:bg-indigo-800'}`}>
            <Users size={20} className="mr-3" /> Student List
          </button>
          <button onClick={() => setActiveTab('certificates')} className={`w-full flex items-center p-3 rounded transition ${activeTab === 'certificates' ? 'bg-indigo-700' : 'hover:bg-indigo-800'}`}>
            <FileText size={20} className="mr-3" /> Certificates
          </button>
          <button onClick={() => setActiveTab('inbox')} className={`w-full flex items-center p-3 rounded transition ${activeTab === 'inbox' ? 'bg-indigo-700' : 'hover:bg-indigo-800'}`}>
            <Mail size={20} className="mr-3" /> Inbox <span className="ml-auto bg-orange-500 text-xs px-2 py-0.5 rounded-full">{messages.length}</span>
          </button>
          <button onClick={handleLogout} className="w-full flex items-center p-3 rounded hover:bg-red-800 mt-10 text-red-200">
            <LogOut size={20} className="mr-3" /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 overflow-y-auto z-0">
        
        {/* New Admission Tab */}
        {activeTab === 'admission' && (
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md no-print">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-2">Student Admission Form</h2>
            <form onSubmit={submitAdmission} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1 md:col-span-2 bg-indigo-50 p-4 rounded-md">
                <h3 className="font-semibold text-indigo-900 mb-3">Registration Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="label">Registration No.</label>
                    <input type="text" className="input" required value={admissionForm.regNo || ''} onChange={e => setAdmissionForm({...admissionForm, regNo: e.target.value})} placeholder="e.g. VCE/2023/001" />
                  </div>
                  <div>
                    <label className="label">Registration Date</label>
                    <input type="date" className="input" required value={admissionForm.regDate || ''} onChange={e => setAdmissionForm({...admissionForm, regDate: e.target.value})} />
                  </div>
                </div>
              </div>

              <div>
                <label className="label">Student Name</label>
                <input type="text" className="input" required value={admissionForm.name || ''} onChange={e => setAdmissionForm({...admissionForm, name: e.target.value})} />
              </div>
              <div>
                <label className="label">Father's Name</label>
                <input type="text" className="input" required value={admissionForm.fatherName || ''} onChange={e => setAdmissionForm({...admissionForm, fatherName: e.target.value})} />
              </div>
              <div>
                <label className="label">Date of Birth</label>
                <input type="date" className="input" required value={admissionForm.dob || ''} onChange={e => setAdmissionForm({...admissionForm, dob: e.target.value})} />
              </div>
              <div>
                <label className="label">Mobile Number</label>
                <input type="tel" className="input" required value={admissionForm.mobile || ''} onChange={e => setAdmissionForm({...admissionForm, mobile: e.target.value})} />
              </div>
              
              <div>
                <label className="label">Qualification</label>
                <select className="input" value={admissionForm.qualification} onChange={e => setAdmissionForm({...admissionForm, qualification: e.target.value})}>
                  {['Matric', 'I.Sc', 'I.Com', 'I.A', 'B.A', 'B.Com', 'B.Sc', 'Other'].map(q => <option key={q} value={q}>{q}</option>)}
                </select>
                {admissionForm.qualification === 'Other' && (
                  <input type="text" className="input mt-2" placeholder="Specify Qualification" value={admissionForm.otherQualification || ''} onChange={e => setAdmissionForm({...admissionForm, otherQualification: e.target.value})} />
                )}
              </div>

              <div>
                <label className="label">Course</label>
                <select className="input" required value={admissionForm.courseId} onChange={e => setAdmissionForm({...admissionForm, courseId: e.target.value})}>
                  <option value="">Select Course</option>
                  {courses.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="label">Address</label>
                <textarea className="input" rows={2} value={admissionForm.address || ''} onChange={e => setAdmissionForm({...admissionForm, address: e.target.value})}></textarea>
              </div>

              <div>
                <label className="label">Student Photo</label>
                <input type="file" accept="image/*" onChange={e => handlePhotoUpload(e, 'photo')} />
                {photoPreview && <img src={photoPreview} alt="Preview" className="h-24 mt-2 border" />}
              </div>
              <div>
                <label className="label">Signature</label>
                <input type="file" accept="image/*" onChange={e => handlePhotoUpload(e, 'sign')} />
                {signPreview && <img src={signPreview} alt="Preview" className="h-12 mt-2 border" />}
              </div>

              <div className="col-span-1 md:col-span-2 mt-4">
                <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-md hover:bg-indigo-700 font-bold shadow-lg">Submit Admission</button>
              </div>
            </form>
          </div>
        )}

        {/* Student List & ID Card View */}
        {activeTab === 'students' && (
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow no-print">
               <h2 className="text-xl font-bold mb-4">Enrolled Students</h2>
               <div className="overflow-x-auto">
                 <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                     <tr>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reg No</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                       <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                     </tr>
                   </thead>
                   <tbody className="bg-white divide-y divide-gray-200">
                     {students.map(student => (
                       <tr key={student.id}>
                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{student.regNo}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.name}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{courses.find(c => c.id === student.courseId)?.name}</td>
                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex space-x-3">
                           <button onClick={() => deleteStudent(student.id)} className="text-red-600 hover:text-red-900"><Trash2 size={16}/></button>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>

            {/* ID Card Generation Preview Section - Only shows specific cards if user selects, but for demo showing last added */}
            {students.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow mt-8">
                <div className="flex justify-between items-center mb-4 no-print">
                  <h3 className="text-lg font-bold">Latest ID Card Preview</h3>
                  <PrintButton />
                </div>
                {/* ID CARD TEMPLATE */}
                <div className="border-2 border-indigo-900 w-[350px] mx-auto bg-white relative overflow-hidden print-card">
                  <div className="bg-indigo-900 text-white text-center py-2">
                    <h2 className="text-sm font-bold">VARTIKA COMPUTER EDUCATION</h2>
                    <p className="text-[10px]">Suiya Bazar, Banka-813106</p>
                  </div>
                  <div className="p-4 flex flex-col items-center">
                    <img 
                      src={students[students.length-1].photoUrl || 'https://via.placeholder.com/100'} 
                      alt="Student" 
                      className="w-24 h-24 object-cover border border-gray-300 mb-2"
                    />
                    <h3 className="font-bold text-lg uppercase text-indigo-900">{students[students.length-1].name}</h3>
                    <p className="text-xs text-gray-600 mb-2">Student</p>
                    
                    <div className="w-full text-sm space-y-1 text-left px-2">
                      <div className="flex"><span className="w-20 font-semibold">Reg No:</span> <span>{students[students.length-1].regNo}</span></div>
                      <div className="flex"><span className="w-20 font-semibold">Course:</span> <span>{courses.find(c => c.id === students[students.length-1].courseId)?.name}</span></div>
                      <div className="flex"><span className="w-20 font-semibold">DOB:</span> <span>{students[students.length-1].dob}</span></div>
                      <div className="flex"><span className="w-20 font-semibold">Mobile:</span> <span>{students[students.length-1].mobile}</span></div>
                    </div>
                  </div>
                  <div className="bg-orange-500 h-2 w-full mt-2"></div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Certificates Tab */}
        {activeTab === 'certificates' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow no-print">
              <h3 className="font-bold text-lg mb-4">Generate Certificate</h3>
              <form onSubmit={submitCertificate} className="space-y-4">
                
                {/* Admission List Dropdown */}
                <div>
                   <label className="label">Select Student (Admission List)</label>
                   <select 
                      className="input" 
                      onChange={handleStudentSelectForCert} 
                      value={selectedStudentForCert?.id || ''}
                   >
                      <option value="">-- Select Student --</option>
                      {students.map(s => (
                        <option key={s.id} value={s.id}>{s.name} ({s.regNo})</option>
                      ))}
                   </select>
                </div>

                {/* Display Selected Student Info */}
                {selectedStudentForCert && (
                  <div className="bg-indigo-50 p-4 rounded border border-indigo-100 flex items-start gap-4">
                    <img 
                      src={selectedStudentForCert.photoUrl || 'https://via.placeholder.com/100'} 
                      alt="Student" 
                      className="w-20 h-20 object-cover rounded border" 
                    />
                    <div className="text-sm">
                      <p><strong>Name:</strong> {selectedStudentForCert.name}</p>
                      <p><strong>Father:</strong> {selectedStudentForCert.fatherName}</p>
                      <p><strong>Course:</strong> {courses.find(c => c.id === selectedStudentForCert.courseId)?.name}</p>
                      <p><strong>Reg Date:</strong> {selectedStudentForCert.regDate}</p>
                    </div>
                  </div>
                )}

                <input type="text" className="input" placeholder="Certificate Number" required value={certForm.certNo || ''} onChange={e => setCertForm({...certForm, certNo: e.target.value})} />
                
                <div className="grid grid-cols-2 gap-2">
                   <div>
                     <label className="text-xs text-gray-500">From</label>
                     <input type="date" className="input" required value={certForm.fromDate || ''} onChange={e => setCertForm({...certForm, fromDate: e.target.value})} />
                   </div>
                   <div>
                     <label className="text-xs text-gray-500">To</label>
                     <input type="date" className="input" required value={certForm.tillDate || ''} onChange={e => setCertForm({...certForm, tillDate: e.target.value})} />
                   </div>
                </div>
                <input type="text" className="input" placeholder="Course Name (Manual Override)" required value={certForm.courseName || ''} onChange={e => setCertForm({...certForm, courseName: e.target.value})} />
                <div className="grid grid-cols-2 gap-2">
                   <input type="text" className="input" placeholder="Marks" required value={certForm.marks || ''} onChange={e => setCertForm({...certForm, marks: e.target.value})} />
                   <input type="text" className="input" placeholder="Grade" required value={certForm.grade || ''} onChange={e => setCertForm({...certForm, grade: e.target.value})} />
                </div>
                <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 font-bold" disabled={!selectedStudentForCert}>
                  Issue Certificate
                </button>
              </form>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-lg mb-4">Issued Certificates</h3>
              <ul className="space-y-2">
                {certificates.map(cert => (
                  <li key={cert.certNo} className="border p-2 rounded flex justify-between items-center text-sm">
                    <span>{cert.certNo} - {students.find(s=>s.id === cert.studentId)?.name}</span>
                    <span className="text-green-600 font-bold">{cert.grade}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Inbox */}
        {activeTab === 'inbox' && (
          <div className="bg-white rounded-lg shadow overflow-hidden no-print">
             <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {messages.map(msg => (
                    <tr key={msg.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{msg.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {msg.name} <br/> <span className="text-xs font-normal text-gray-500">{msg.contact}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${msg.type === 'join_request' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                          {msg.type === 'join_request' ? 'Admission' : 'Inquiry'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                        <span className="font-bold">{msg.subject}</span> - {msg.message}
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        )}

      </main>

      <style>{`
        .label { display: block; font-size: 0.875rem; font-weight: 500; color: #374151; margin-bottom: 0.25rem; }
        .input { width: 100%; border-radius: 0.375rem; border: 1px solid #d1d5db; padding: 0.5rem; outline: none; transition: border-color 0.15s; }
        .input:focus { border-color: #4f46e5; ring: 2px solid #e0e7ff; }
      `}</style>
    </div>
  );
};