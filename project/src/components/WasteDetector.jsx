import React, { useEffect, useRef } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import { motion } from 'framer-motion';

const WasteDetector = ({ image, predictions, setPredictions, isProcessing, setIsProcessing }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (image) {
      detectObjects();
    }
  }, [image]);

  const detectObjects = async () => {
    setIsProcessing(true);
    try {
      const model = await cocoSsd.load();
      const img = new Image();
      img.src = image;
      img.onload = async () => {
        const detections = await model.detect(img);
        setPredictions(detections);
        drawDetections(img, detections);
        setIsProcessing(false);
      };
    } catch (error) {
      console.error('Error in waste detection:', error);
      setIsProcessing(false);
    }
  };

  const drawDetections = (image, detections) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = image.width;
    canvas.height = image.height;

    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    
    detections.forEach(detection => {
      const [x, y, width, height] = detection.bbox;
      ctx.strokeStyle = '#FF0000';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, height);
      
      ctx.fillStyle = '#FF0000';
      ctx.fillText(
        `${detection.class} (${Math.round(detection.score * 100)}%)`,
        x,
        y > 10 ? y - 5 : 10
      );
    });
  };

  return (
    <div className="relative">
      {isProcessing && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75"
        >
          <div className="text-lg text-blue-600">Processing...</div>
        </motion.div>
      )}
      
      <canvas
        ref={canvasRef}
        className="w-full rounded-lg shadow-md"
      />
      
      {predictions.length > 0 && (
        <div className="mt-4">
          <h3 className="text-xl font-semibold mb-2">Detected Items:</h3>
          <ul className="space-y-2">
            {predictions.map((pred, idx) => (
              <motion.li
                key={idx}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="p-2 bg-blue-50 rounded"
              >
                {pred.class} - {Math.round(pred.score * 100)}% confidence
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};