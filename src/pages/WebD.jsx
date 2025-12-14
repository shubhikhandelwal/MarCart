import React from "react";
import { useState, useEffect } from "react";


const WebDevRoadmapPage = () => {
  const [opacity, setOpacity] = useState("opacity-0");
  
      useEffect(() => {
          setTimeout(() => {
              setOpacity("opacity-100");
          }, 100);
      }, []);

     return (
      <div className = {`bg-[#0F0D15] text-white h-full w-full px-32 py-20 ${opacity}`}>
        <h1 className="text-5xl font-extrabold text-center mb-4">Web Development Roadmap</h1>
        <div className="w-24 h-1 bg-red-600 mx-auto mb-12"></div>
  
        <p className="text-xl text-gray-300 text-center max-w-4xl mx-auto mb-16">
          Begin your web development journey step by step — from basic HTML to deploying full-stack applications.
        </p>
  
        <div className="space-y-16">
          <div className="bg-[#1A1823] p-10 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-red-500">Phase 1: Basics</h2>
            <ul className="list-disc list-inside text-gray-300 text-lg leading-relaxed">
              <li>HTML fundamentals & semantic elements</li>
              <li>CSS (Box model, Flexbox, Grid)</li>
              <li>JavaScript basics (variables, loops, functions)</li>
              <li>Version control with Git & GitHub</li>
            </ul>
          </div>
  
          <div className="bg-[#1A1823] p-10 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-red-500">Phase 2: Intermediate</h2>
            <ul className="list-disc list-inside text-gray-300 text-lg leading-relaxed">
              <li>DOM manipulation & events</li>
              <li>Modern JavaScript (ES6+)</li>
              <li>Responsive design using media queries</li>
              <li>Mini project: Build a portfolio page</li>
            </ul>
          </div>
  
          
          <div className="bg-[#1A1823] p-10 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-red-500">Phase 3: Advanced Frontend</h2>
            <ul className="list-disc list-inside text-gray-300 text-lg leading-relaxed">
              <li>React.js fundamentals (JSX, props, state)</li>
              <li>React hooks (useState, useEffect)</li>
              <li>React Router for page navigation</li>
              <li>Redux or Context API for state management</li>
            </ul>
          </div>
  
          
          <div className="bg-[#1A1823] p-10 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6 text-red-500">Phase 4: Backend & Deployment</h2>
            <ul className="list-disc list-inside text-gray-300 text-lg leading-relaxed">
              <li>Node.js and Express.js</li>
              <li>MongoDB basics & connecting with Mongoose</li>
              <li>Building and consuming REST APIs</li>
              <li>Deployment using Vercel / Render / Netlify</li>
            </ul>
          </div>
        </div>
  
      </div>
    );
  };
  
  export default WebDevRoadmapPage;
  