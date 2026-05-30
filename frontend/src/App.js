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
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Vision Intelligence
          </h2>
          <p className="mt-2 text-lg text-gray-600">
            Upload an image and let our AI instantly identify the objects within it.
          </p>
        </div>

        <div className="bg-white shadow-xl rounded-2xl overflow-hidden p-6 border border-gray-100">
          
          {/* Upload Dropzone */}
          <div className="flex items-center justify-center w-full mb-6">
            <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition duration-300">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <svg className="w-10 h-10 mb-4 text-gray-500" fill="none" viewBox="0 0 20 16">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"/>
                </svg>
                <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                <p className="text-xs text-gray-400">PNG, JPG, or JPEG (Max 10MB)</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>
          </div>

          {/* Action Button */}
          <button 
            onClick={handleUpload} 
            disabled={!image || loading}
            className={`w-full py-4 text-lg font-bold text-white rounded-xl transition duration-300 shadow-md
              ${!image || loading 
                ? 'bg-indigo-300 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'}`}
          >
            {loading ? 'Analyzing Image...' : 'Identify Objects'}
          </button>
        </div>

        {/* Results Section */}
        {preview && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Image Preview WITH CLEAN BOUNDING BOXES */}
            <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Analysis View</h3>
              
              <div className="relative inline-block w-full rounded-xl overflow-hidden shadow-sm">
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
                        border: `1px solid ${boxColor}`,
                        boxShadow: `0 0 2px ${boxColor}`, // Adds a slight glow to make boxes pop
                        pointerEvents: 'none'
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Detections List WITH COLOR LEGEND */}
            {results && (
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 h-full">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Detected Objects</h3>
                {results.length === 0 ? (
                  <div className="bg-orange-50 text-orange-700 p-4 rounded-lg flex items-center">
                    <span className="block sm:inline">No distinct objects detected in this image.</span>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {results.map((item, index) => {
                      const boxColor = getColorForClass(item.class_name);
                      
                      return (
                        <li key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                          <div className="flex items-center">
                            {/* The small color swatch box */}
                            <div 
                              className="w-4 h-4 rounded shadow-sm mr-3 border border-gray-200"
                              style={{ backgroundColor: boxColor }}
                            />
                            <span className="font-bold text-gray-800 capitalize text-lg">{item.class_name}</span>
                          </div>
                          
                          <span className="px-3 py-1 bg-gray-200 text-gray-700 font-medium rounded-full text-sm">
                            {(item.confidence * 100).toFixed(1)}% Match
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}