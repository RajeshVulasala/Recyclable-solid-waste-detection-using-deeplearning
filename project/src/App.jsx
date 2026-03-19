import React, { useState, useRef } from 'react';
import Webcam from 'react-webcam';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import WasteDetector from './components/WasteDetector';
import UploadArea from './components/UploadArea';
import CameraCapture from './components/CameraCapture';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const webcamRef = useRef(null);

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false
  });

  const captureImage = () => {
    const screenshot = webcamRef.current.getScreenshot();
    setImage(screenshot);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-100 to-blue-100">
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="container mx-auto px-4 py-8"
      >
        <h1 className="text-4xl font-bold text-center mb-8 text-blue-900">
          Recyclable Waste Detection
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-red-600">
              Upload or Capture Image
            </h2>
            
            <UploadArea
              getRootProps={getRootProps}
              getInputProps={getInputProps}
              image={image}
            />

            <div className="mt-4">
              <CameraCapture
                webcamRef={webcamRef}
                captureImage={captureImage}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">
              Detection Results
            </h2>
            
            <WasteDetector
              image={image}
              predictions={predictions}
              setPredictions={setPredictions}
              isProcessing={isProcessing}
              setIsProcessing={setIsProcessing}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}