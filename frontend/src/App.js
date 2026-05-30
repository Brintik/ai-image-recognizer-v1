import React, { useState } from 'react';

// An expanded palette of 20 highly distinct, professional colors
const COLORS = [
  '#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7',
  '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#06b6d4',
  '#f43f5e', '#8b5cf6', '#10b981', '#f59e0b', '#d946ef',
  '#84cc16', '#0ea5e9', '#64748b', '#f472b6', '#c026d3'
];

// A "memory" dictionary to permanently link a class name to a specific color
const colorMemory = {};
let nextColorIndex = 0;

// Helper function that strictly assigns unique colors
const getColorForClass = (className) => {
  // If we haven't seen this object type before, assign it the next available color
  if (!colorMemory[className]) {
    colorMemory[className] = COLORS[nextColorIndex % COLORS.length];
    nextColorIndex++; // Move to the next color in the palette
  }
  // Return the permanently remembered color
  return colorMemory[className];
};

export default function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageDims, setImageDims] = useState({ width: 0, height: 0 });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResults(null);
      setImageDims({ width: 0, height: 0 });
    }
  };

  const handleImageLoad = (e) => {
    setImageDims({
      width: e.target.naturalWidth,
      height: e.target.naturalHeight,
    });
  };

  const handleUpload = async () => {
    if (!image) return;
    setLoading(true);

    const formData = new FormData();
    formData.append('file', image);

    try {
        const response = await fetch('https://brintikmajumder-image-recognizer-api.hf.space/api/predict', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResults(data.detections);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between font-sans selection:bg-teal-500 selection:text-slate-950">
      
      {/* 1. STICKY PREMIUM NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/70 border-b border-slate-800/60 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-xl shadow-lg shadow-teal-500/10">
              <svg className="w-5 h-5 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                VisionPulse
              </span>
              <span className="hidden sm:inline-block ml-2 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-teal-400 bg-teal-500/10 border border-teal-500/20 rounded-full uppercase">
                YOLOv8 Live
              </span>
            </div>
          </div>

          {/* Source Code Action Button */}
          <a 
            href="https://github.com/Brintik/image-recognizer-master" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-all shadow-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.008.069-.008 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>Repository</span>
          </a>

        </div>
      </header>

      {/* 2. MAIN CONTENT CONTAINER */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* PLACE YOUR ENTIRE EXISTING UPLOAD BUTTON, IMAGE WINDOW, AND RESULTS MATRIX HERE */}
      </main>

      {/* 3. ENTERPRISE FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-900 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Engineering Metadata */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <p className="text-sm text-slate-400 font-medium">
              Designed & Engineered by <span className="text-white hover:text-teal-400 transition-colors cursor-pointer">Your Name</span>
            </p>
            <p className="text-xs text-slate-600">
              Full-Stack Architecture • React + FastAPI + Docker
            </p>
          </div>

          {/* Professional Profiles */}
          <div className="flex items-center gap-4">
            <a 
              href="https://linkedin.com/in/brintikmajumder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 text-slate-500 hover:text-blue-400 hover:bg-slate-900 rounded-lg transition-all"
              title="Connect on LinkedIn"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}

export default App;