import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Award, Users, MapPin } from 'lucide-react';
import { useApp } from '../context';

export const Home: React.FC = () => {
  const { courses } = useApp();
  const [currentBg, setCurrentBg] = useState(0);

  // Images for the Computer Education Center Background
  const heroImages = [
    "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1920&q=80", // Classroom
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1920&q=80", // Students
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1920&q=80", // Working
    "https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?auto=format&fit=crop&w=1920&q=80"  // Tech
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, [heroImages.length]);

  return (
    <div>
      {/* Hero Section with Image Slider Background */}
      <div className="relative overflow-hidden min-h-[600px] flex items-center">
        
        {/* Background Slider */}
        {heroImages.map((img, index) => (
          <div 
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentBg ? 'opacity-100' : 'opacity-0'}`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        
        {/* Dark Overlay for Readability */}
        <div className="absolute inset-0 bg-slate-900/80"></div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between z-10 w-full">
          
          {/* Text Content */}
          <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 drop-shadow-lg">
              <span className="text-white block text-2xl md:text-3xl mb-2">Welcome to</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600">
                VARTIKA
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-500 to-purple-500">
                COMPUTER EDUCATION
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 max-w-2xl mb-8 leading-relaxed font-light">
              Unlock your potential with our expert-led computer courses. Building digital careers in Banka since 2023.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/courses" className="bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 px-8 rounded-full hover:from-orange-600 hover:to-red-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Explore Courses
              </Link>
              <Link to="/contact" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-slate-900 transition">
                Contact Us
              </Link>
            </div>
          </div>

          {/* 3D Animation Section */}
          <div className="md:w-1/2 flex justify-center items-center">
             <div className="laptop-container transform scale-110">
               <div className="laptop">
                 <div className="screen">
                   <div className="screen-content">
                     <div className="code-lines">
                       <div className="line"></div>
                       <div className="line"></div>
                       <div className="line"></div>
                       <div className="line"></div>
                     </div>
                   </div>
                 </div>
                 <div className="base"></div>
               </div>
             </div>
          </div>

        </div>
      </div>

      {/* Facts Section */}
      <div className="bg-white/95 backdrop-blur-sm py-12 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-4 transform hover:scale-105 transition duration-300">
            <Users className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
            <h3 className="text-4xl font-extrabold text-slate-800">500+</h3>
            <p className="text-slate-500 font-medium">Happy Students</p>
          </div>
          <div className="p-4 transform hover:scale-105 transition duration-300">
            <BookOpen className="w-12 h-12 text-pink-600 mx-auto mb-3" />
            <h3 className="text-4xl font-extrabold text-slate-800">{courses.length}+</h3>
            <p className="text-slate-500 font-medium">Courses</p>
          </div>
          <div className="p-4 transform hover:scale-105 transition duration-300">
            <Award className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
            <h3 className="text-4xl font-extrabold text-slate-800">100%</h3>
            <p className="text-slate-500 font-medium">Certified</p>
          </div>
          <div className="p-4 transform hover:scale-105 transition duration-300">
            <MapPin className="w-12 h-12 text-pink-600 mx-auto mb-3" />
            <h3 className="text-4xl font-extrabold text-slate-800">1</h3>
            <p className="text-slate-500 font-medium">Prime Location</p>
          </div>
        </div>
      </div>

      {/* Featured Courses Preview */}
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-bold tracking-wider uppercase text-sm">Grow Skills</span>
            <h2 className="text-4xl font-extrabold text-slate-900 mt-2 mb-4">Our Popular Courses</h2>
            <div className="w-20 h-1 bg-indigo-600 mx-auto rounded-full"></div>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">Choose from a wide range of career-oriented programs designed to get you job-ready.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {courses.slice(0, 3).map(course => (
              <div key={course.id} className="group bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative h-56 overflow-hidden">
                   <img src={course.image} alt={course.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-900 shadow">
                     {course.duration}
                   </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">{course.name}</h3>
                  <p className="text-slate-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <span className="text-pink-600 font-bold">{course.fees}</span>
                    <Link to="/courses" className="text-indigo-600 font-bold hover:text-indigo-800 flex items-center text-sm">
                      View Details <span className="ml-1 text-lg">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/courses" className="inline-block bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-indigo-700 transition shadow-lg">View All {courses.length} Courses</Link>
          </div>
        </div>
      </div>

      {/* Why Us */}
      <div className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900">Why Choose <span className="text-pink-600">Vartika?</span></h2>
            <p className="text-slate-600 mb-8 text-lg">We don't just teach computers; we build careers. Our practical approach ensures you are ready for the industry.</p>
            <ul className="space-y-4">
              {[
                "Experienced & Dedicated Faculty",
                "Practical Oriented Training (90% Practical)",
                "Modern Computer Lab with High-Speed WiFi",
                "Affordable Fee Structure with Installments",
                "100% Placement Assistance",
                "ISO Certified Institute"
              ].map((item, index) => (
                <li key={index} className="flex items-center text-slate-700">
                  <div className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full mr-4 flex items-center justify-center text-xs font-bold">✓</div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-1/2">
             <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Classroom" className="rounded-xl shadow-2xl" />
          </div>
        </div>
      </div>
      
       {/* Map Section */}
       <div className="h-96 w-full bg-slate-200 relative">
          <div className="absolute inset-0 flex items-center justify-center">
             <iframe 
               title="Google Map"
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.281691234567!2d86.9!3d24.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ4JzAwLjAiTiA4NsKwNTQnMDAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen 
               loading="lazy"
               className="w-full h-full filter grayscale hover:grayscale-0 transition duration-500"
             ></iframe>
             <div className="absolute bottom-4 left-4 bg-white p-4 rounded shadow-lg max-w-xs animate-bounce-slow">
                <div className="flex items-start">
                   <MapPin className="text-red-500 mr-2 mt-1" size={20} />
                   <div>
                     <p className="font-bold text-indigo-900">Visit Us Today!</p>
                     <p className="text-sm text-slate-600">Suiya Bazar, Near UCO Bank<br/>BANKA-813106</p>
                   </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};