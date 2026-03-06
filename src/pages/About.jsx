import React from "react";

import { useNavigate } from "react-router-dom";
function About() {
  const navigate = useNavigate();
  const features = [
    {
      title: "Client-Side Routing",
      desc: "Zero-reload navigation via React Router HashRouter for instant transitions.",
    },
    {
      title: "Dynamic Routes",
      desc: "Parameterized paths like /users/:id map to unique user detail pages.",
    },
    {
      title: "Active Link Highlighting",
      desc: "NavLink automatically applies active styles to the current route.",
    },
    {
      title: "Component Architecture",
      desc: "Clean separation of pages, layout, and data for easy maintenance.",
    },
  ];
  return (
    <div className=" p-10 m-5 bg-gray-100 rounded-lg shadow-md">
      <h1 className="text-4xl sm:text-5xl text-center font-black tracking-tighter text-white mb-4">
        What is <span className="text-emerald-400">Users App?</span>
      </h1>

      <img
        className="w-1/8 h-1/8 mx-auto"
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="users"
      />
      <p className="text-lg text-gray-400 text-center p-4">
        Users App is a demonstration app built with React 18 and React Router
        v6, showcasing best practices for multi-page SPA architecture.This app
        features client-side routing, dynamic route parameters, active link
        highlighting, and a clean component architecture for easy maintenance.
      </p>

      <main className="pt-6 pb-16 px-6 max-w-3xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-gray-600 border border-gray-700 rounded-2xl p-5 hover:border-emerald-400/50 hover:-translate-y-1 transition-all duration-200">
              <div className="font-bold text-white text-sm mb-1">{f.title}</div>
              <div className="text-gray-400 text-sm leading-relaxed">
                {f.desc}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-700 text-gray-400 text-sm font-semibold hover:text-gray-900 hover:border-gray-500 transition-all"
          >
            ← Go Back
          </button>
        </div>
      </main>
    </div>
  );
}
export default About;
