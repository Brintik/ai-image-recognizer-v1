import React, { useState } from 'react';

// An expanded palette of highly distinct, professional colors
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
  
  // State for the interactive Email Copy button
  const [copied, setCopied] = useState(false);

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

  // Modern clipboard copy function for the footer
  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("brintikmajumder@gmail.com");
    setCopied(true);
    // Revert back to "Email Me" after 2 seconds
    setTimeout(() => setCopied(false), 2000);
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

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <a 
              href="https://linkedin.com/in/brintikmajumder" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-blue-400 bg-slate-900 border border-slate-800 hover:border-blue-900/50 rounded-xl transition-all shadow-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span className="hidden sm:inline">LinkedIn</span>
            </a>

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

      {/* 2. MAIN CONTENT DASHBOARD */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        
        {/* Title & Upload Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Detect Objects. <br/><span className="text-teal-400">Instantly.</span></h2>
              <p className="mt-2 text-slate-400 text-sm">Upload an image to our Neural Network and receive real-time bounding box telemetry.</p>
            </div>

            <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-4">
              <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-slate-600 border-dashed rounded-xl cursor-pointer bg-slate-800 hover:bg-slate-700/50 transition duration-300 group">
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <svg className="w-10 h-10 mb-3 text-slate-400 group-hover:text-teal-400 transition-colors" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                  </svg>
                  <p className="mb-2 text-sm text-slate-300"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                  <p className="text-xs text-slate-500">PNG, JPG (Max 10MB)</p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>

              <button 
                onClick={handleUpload} 
                disabled={!image || loading}
                className={`mt-4 w-full py-3 text-sm font-bold text-white rounded-xl transition duration-300 shadow-md flex items-center justify-center gap-2
                  ${!image || loading 
                    ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                    : 'bg-teal-600 hover:bg-teal-500 hover:shadow-teal-500/20 transform hover:-translate-y-0.5'}`}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Analyzing Image...
                  </>
                ) : 'Run Analysis'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-800/30 border border-slate-800 rounded-3xl p-6">
            
            <div className="flex flex-col h-full">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Live Telemetry</h3>
              <div className="relative w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-700 min-h-[250px] flex items-center justify-center">
                
                {!preview ? (
                  <div className="flex flex-col items-center justify-center p-8 text-center opacity-50">
                    <svg className="w-12 h-12 text-slate-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm font-medium text-slate-400">Awaiting visual input...</p>
                  </div>
                ) : (
                  <>
                    <img 
                      src={preview} 
                      alt="Upload preview" 
                      onLoad={handleImageLoad}
                      className="w-full h-auto block" 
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
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col h-full">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Detection Confidence</h3>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex-grow overflow-y-auto max-h-[400px]">
                
                {!results ? (
                  <div className="h-full flex items-center justify-center text-center opacity-50 p-4">
                    <p className="text-sm font-medium text-slate-400">Run analysis to view object tracking data.</p>
                  </div>
                ) : results.length === 0 ? (
                  <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg text-orange-400 text-sm">
                    No distinct objects detected in this image.
                  </div>
                ) : (
                  <ul className="space-y-4">
                    {results.map((item, index) => {
                      const boxColor = getColorForClass(item.class_name);
                      const confidencePercent = (item.confidence * 100).toFixed(1);
                      
                      return (
                        <li key={index} className="flex flex-col">
                          <div className="flex justify-between items-center mb-1">
                            <div className="flex items-center">
                              <div 
                                className="w-3 h-3 rounded-full shadow-sm mr-2"
                                style={{ backgroundColor: boxColor }}
                              />
                              <span className="font-semibold text-slate-200 capitalize text-sm">{item.class_name}</span>
                            </div>
                            <span className="text-xs text-slate-400 font-mono">{confidencePercent}%</span>
                          </div>
                          
                          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className="h-1.5 rounded-full transition-all duration-1000 ease-out"
                              style={{ width: `${confidencePercent}%`, backgroundColor: boxColor }}
                            />
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* 3. ENTERPRISE FOOTER WITH INTERACTIVE COPY BUTTON */}
      <footer className="bg-slate-950 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex flex-col items-center sm:items-start gap-1">
            <p className="text-sm text-slate-400 font-medium">
              Designed & Engineered by <span className="text-white hover:text-teal-400 transition-colors cursor-pointer">Brintik Majumder</span>
            </p>
            <p className="text-xs text-slate-600">
              Full-Stack Architecture • React + FastAPI + Docker
            </p>
          </div>

          <div className="flex items-center">
            <button 
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-300 hover:text-teal-400 bg-slate-900 border border-slate-800 hover:border-teal-900/50 rounded-xl transition-all shadow-sm cursor-pointer"
              title="Copy Email Address to Clipboard"
            >
              {copied ? (
                // Green checkmark icon when copied
                <svg className="w-4 h-4 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                // Normal envelope icon
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              )}
              <span className="hidden sm:inline">
                {copied ? "Copied!" : "Contact Me"}
              </span>
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
}