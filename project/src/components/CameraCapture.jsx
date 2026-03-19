import React from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';

const CameraCapture = ({ webcamRef, captureImage }) => {
  return (
    <div className="space-y-4">
      <Webcam
        ref={webcamRef}
        screenshotFormat="image/jpeg"
        className="w-full rounded-lg"
      />
      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={captureImage}
        className="w-full py-2 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Capture Photo
      </motion.button>
    </div>
  );
};