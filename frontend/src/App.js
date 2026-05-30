import React, { useState } from 'react';

// Expanded palette of 20 highly distinct, professional colors
const COLORS = [
  '#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7',
  '#ec4899', '#f97316', '#14b8a6', '#6366f1', '#06b6d4',
  '#f43f5e', '#8b5cf6', '#10b981', '#f59e0b', '#d946ef',
  '#84cc16', '#0ea5e9', '#64748b', '#f472b6', '#c026d3'
];

const colorMemory = {};
let nextColorIndex = 0;

const getColorForClass = (className) => {
  if (!colorMemory[className]) {
    colorMemory[className] = COLORS[nextColorIndex % COLORS.length];
    nextColorIndex++; 
  }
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
      // NOTE: Update this URL to your Hugging Face/Render cloud link!
      const response = await fetch('https://brintikmajumder/image-recognizer-api/api/predict', {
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
          
          {/* Action Buttons Container */}
          <div className="flex items-center gap-3">
            {/* LinkedIn Button */}
            <a 
              href="https://linkedin.com/in/brintikmajumder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-blue-400 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-all shadow-sm"
              title="Connect on LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span className="hidden sm:inline">Connect</span>
            </a>

            {/* Repository Button */}
            <a 
              href="https://github.com/Brintik/image-recognizer-master" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl transition-all shadow-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.008.069-.008 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="hidden sm:inline">Repository</span>
            </a>
          </div>
        </div>
      </header>

      {/* 2. MAIN CONTENT CONTAINER */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Upload Interface */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-center w-full mb-6">
            <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-600 border-dashed rounded-xl cursor-pointer bg-slate-900/50 hover:bg-slate-800/80 transition-all duration-300 group">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-10 h-10 mb-4 text-slate-400 group-hover:text-teal-400 transition-colors" fill="none" viewBox="0 0 20 16">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                </svg>
                <p className="mb-2 text-sm text-slate-400 group-hover:text-slate-300 transition-colors"><span className="font-semibold text-white">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-slate-500">PNG, JPG or JPEG (Max 10MB)</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>
          </div>

          <button 
            onClick={handleUpload} 
            disabled={!image || loading}
            className={`w-full py-4 text-lg font-bold text-white rounded-xl transition-all duration-300 shadow-lg
              ${!image || loading 
                ? 'bg-slate-700 cursor-not-allowed opacity-50' 
                : 'bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-400 hover:to-emerald-500 transform hover:-translate-y-0.5 shadow-teal-500/25'}`}
          >
            {loading ? 'Analyzing Neural Network...' : 'Process Image'}
          </button>
        </div>

        {/* Dynamic Results Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Left Side: The Image/Empty State */}
          <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl shadow-xl flex flex-col justify-center min-h-[300px]">
            {!preview ? (
              <div className="text-center space-y-4">
                <svg className="w-16 h-16 mx-auto text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-slate-500 font-medium tracking-wide">Awaiting image for analysis...</p>
              </div>
            ) : (
              <div className="relative inline-block w-full rounded-xl overflow-hidden bg-slate-900">
                <img 
                  src={preview} 
                  alt="Upload preview" 
                  onLoad={handleImageLoad}
                  className="w-full h-auto block opacity-90" 
                />
                {results && imageDims.width > 0 && results.map((item, index) => {
                  const [x1, y1, x2, y2] = item.bounding_box;
                  const left = (x1 / imageDims.width) * 100;
                  const top = (y1 / imageDims.height) * 100;
                  const width = ((x2 - x1) / imageDims.width) * 100;
                  const height = ((y2 - y1) / imageDims.height) * 100;
                  const boxColor = getColorForClass(item.class_name);

                  return (
                    <div
                      key={index}
                      style={{
                        position: 'absolute',
                        left: `${left}%`,
                        top: `${top}%`,
                        width: `${width}%`,
                        height: `${height}%`,
                        border: `2px solid ${boxColor}`,
                        boxShadow: `0 0 10px ${boxColor}40`, 
                        pointerEvents: 'none'
                      }}
                    />
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Side: Telemetry / Confidence Bars */}
          <div className="bg-slate-800/50 border border-slate-700/50 p-6 rounded-2xl shadow-xl h-full min-h-[300px]">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">Object Telemetry</h3>
            
            {!results ? (
              <div className="flex items-center justify-center h-48">
                <p className="text-slate-600 text-sm">No telemetry data available.</p>
              </div>
            ) : results.length === 0 ? (
              <div className="bg-slate-900/50 border border-slate-700 text-slate-300 p-4 rounded-xl flex items-center">
                <span>No distinct objects detected by the AI.</span>
              </div>
            ) : (
              <ul className="space-y-4">
                {results.map((item, index) => {
                  const boxColor = getColorForClass(item.class_name);
                  const confPct = (item.confidence * 100).toFixed(1);
                  
                  return (
                    <li key={index} className="bg-slate-900/50 p-4 rounded-xl border border-slate-700/50">
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center">
                          <div 
                            className="w-3 h-3 rounded-full mr-3 shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                            style={{ backgroundColor: boxColor, boxShadow: `0 0 8px ${boxColor}` }}
                          />
                          <span className="font-semibold text-slate-200 capitalize tracking-wide">{item.class_name}</span>
                        </div>
                        <span className="text-sm font-bold text-slate-300">{confPct}%</span>
                      </div>
                      
                      {/* The Animated Confidence Bar */}
                      <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2 overflow-hidden">
                        <div 
                          className="h-1.5 rounded-full transition-all duration-1000 ease-out"
                          style={{ 
                            width: `${confPct}%`, 
                            backgroundColor: boxColor,
                            boxShadow: `0 0 10px ${boxColor}`
                          }}
                        ></div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </main>

      {/* 3. ENTERPRISE FOOTER */}
      <footer className="bg-slate-950 border-t border-slate-800/60 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-sm text-slate-400 font-medium">
              Designed & Engineered by <span className="text-white hover:text-teal-400 transition-colors cursor-pointer">Brintik Majumder</span>
            </p>
            <p className="text-xs text-slate-600">
              Full-Stack Architecture • React + FastAPI + Docker
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}