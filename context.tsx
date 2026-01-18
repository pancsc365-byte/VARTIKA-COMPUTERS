import React, { createContext, useContext, useState, useEffect } from 'react';
import { Student, Certificate, Message, Course } from './types';

interface AppContextType {
  students: Student[];
  certificates: Certificate[];
  messages: Message[];
  courses: Course[];
  addStudent: (student: Student) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: string) => void;
  addCertificate: (cert: Certificate) => void;
  addMessage: (msg: Message) => void;
  getStudentByRegNo: (regNo: string) => Student | undefined;
  getCertificateByNo: (certNo: string) => Certificate | undefined;
  getStudentById: (id: string) => Student | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Updated Courses with specific images - Comprehensive List
const INITIAL_COURSES: Course[] = [
  { id: '1', name: 'ADCA', duration: '12 Months', fees: '₹8,000', description: 'Advance Diploma in Computer Application (Office, Excel, Internet, Tally)', image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80' },
  { id: '2', name: 'DCA', duration: '6 Months', fees: '₹4,500', description: 'Diploma in Computer Application (Typing, Fundamentals, Office)', image: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=600&q=80' },
  { id: '3', name: 'Tally Prime', duration: '3 Months', fees: '₹3,500', description: 'Complete Accounting with GST, Taxation, Inventory Management', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=600&q=80' },
  { id: '4', name: 'DTP', duration: '3 Months', fees: '₹3,000', description: 'Desktop Publishing (Photoshop, CorelDraw, PageMaker, InDesign)', image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=600&q=80' },
  { id: '5', name: 'CCC', duration: '3 Months', fees: '₹3,500', description: 'Course on Computer Concepts (NIELIT Syllabus)', image: 'https://images.unsplash.com/photo-1593642532400-2682810df593?auto=format&fit=crop&w=600&q=80' },
  { id: '6', name: 'Web Design', duration: '6 Months', fees: '₹12,000', description: 'HTML5, CSS3, JavaScript, React JS, Bootstrap, Tailwind', image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=600&q=80' },
  { id: '7', name: 'Python Programming', duration: '3 Months', fees: '₹5,000', description: 'Python Fundamentals, Data Structures, OOPs, Projects', image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=600&q=80' },
  { id: '8', name: 'Hardware & Networking', duration: '6 Months', fees: '₹10,000', description: 'PC Assembly, Troubleshooting, LAN/WAN, Routing', image: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=600&q=80' },
  { id: '9', name: 'C Language', duration: '2 Months', fees: '₹3,000', description: 'Programming logic building with C', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=600&q=80' },
  { id: '10', name: 'C++', duration: '2 Months', fees: '₹3,500', description: 'Object Oriented Programming with C++', image: 'https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&w=600&q=80' },
  { id: '11', name: 'Java', duration: '4 Months', fees: '₹6,000', description: 'Core Java, Advanced Java, JDBC, Swing', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80' },
  { id: '12', name: 'AutoCAD', duration: '3 Months', fees: '₹6,500', description: '2D & 3D Drafting for Civil & Mechanical', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80' },
  { id: '13', name: 'Video Editing', duration: '3 Months', fees: '₹8,000', description: 'Premiere Pro, After Effects, Audio Mixing', image: 'https://images.unsplash.com/photo-1574717432711-3ad3c77dad90?auto=format&fit=crop&w=600&q=80' },
  { id: '14', name: 'Digital Marketing', duration: '4 Months', fees: '₹10,000', description: 'SEO, SEM, Social Media Marketing, Content Strategy', image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=600&q=80' },
  { id: '15', name: 'Data Entry Operator', duration: '3 Months', fees: '₹3,000', description: 'Advanced Typing, MS Office, Data Management', image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=600&q=80' },
  { id: '16', name: 'Hindi & English Typing', duration: '3 Months', fees: '₹2,500', description: 'Speed building, Remington Gail, Mangal Font', image: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&w=600&q=80' },
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('vce_students');
    return saved ? JSON.parse(saved) : [];
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('vce_certificates');
    return saved ? JSON.parse(saved) : [];
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('vce_messages');
    return saved ? JSON.parse(saved) : [];
  });

  const [courses] = useState<Course[]>(INITIAL_COURSES);

  useEffect(() => {
    localStorage.setItem('vce_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('vce_certificates', JSON.stringify(certificates));
  }, [certificates]);

  useEffect(() => {
    localStorage.setItem('vce_messages', JSON.stringify(messages));
  }, [messages]);

  const addStudent = (student: Student) => setStudents(prev => [...prev, student]);
  const updateStudent = (updated: Student) => setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  const deleteStudent = (id: string) => setStudents(prev => prev.filter(s => s.id !== id));
  
  const addCertificate = (cert: Certificate) => setCertificates(prev => [...prev, cert]);
  
  const addMessage = (msg: Message) => setMessages(prev => [msg, ...prev]);

  const getStudentByRegNo = (regNo: string) => students.find(s => s.regNo === regNo);
  const getCertificateByNo = (certNo: string) => certificates.find(c => c.certNo === certNo);
  const getStudentById = (id: string) => students.find(s => s.id === id);

  return (
    <AppContext.Provider value={{
      students,
      certificates,
      messages,
      courses,
      addStudent,
      updateStudent,
      deleteStudent,
      addCertificate,
      addMessage,
      getStudentByRegNo,
      getCertificateByNo,
      getStudentById
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};