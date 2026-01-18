import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Courses } from './pages/Courses';
import { CertificateVerification } from './pages/CertificateVerification';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminLogin } from './pages/AdminLogin';
import { StudentLogin } from './pages/StudentLogin';
import { StudentDashboard } from './pages/StudentDashboard';

// Placeholder Pages
const About = () => <div className="p-10 text-center"><h1 className="text-2xl font-bold mb-4">About Us</h1><p>Director Message and Institute details would go here.</p></div>;
const Contact = () => <div className="p-10 text-center"><h1 className="text-2xl font-bold mb-4">Contact Us</h1><p>Contact Form and Google Map details.</p></div>;

const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/verification" element={<CertificateVerification />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminRoute />} />
            
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/student-portal" element={<StudentDashboard />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </AppProvider>
  );
};

// Wrapper to handle admin auth check (simplified for demo)
const AdminRoute = () => {
  const isAuth = localStorage.getItem('isAdminAuth') === 'true';
  const urlParams = new URLSearchParams(window.location.search);
  const adminParam = urlParams.get('admin');

  if (isAuth || adminParam === 'true') {
     return <AdminDashboard />;
  }
  return <Navigate to="/admin-login" replace />;
};

export default App;