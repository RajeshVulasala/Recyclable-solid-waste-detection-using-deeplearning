import React from 'react';
import { motion } from 'framer-motion';

const UploadArea = ({ getRootProps, getInputProps, image }) => {
  return (
    <div
      {...getRootProps()}
      className="border-2 border-dashed border-blue-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
    >
      <input {...getInputProps()} />
      
      {image ? (
        <motion.img
          src={image}
          alt="Uploaded waste"
          className="max-w-full h-auto rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />
      ) : (
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <p className="text-lg text-gray-600">
            Drag & drop an image here, or click to select
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Supports: JPG, PNG, WEBP
          </p>
        </motion.div>
      )}
    </div>
  );
};