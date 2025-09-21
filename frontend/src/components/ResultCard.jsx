import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const ResultCard = ({ result }) => {
  const [copied, setCopied] = useState(false);

  // Function to handle speech output
  const speakCaption = (caption) => {
    const utterance = new SpeechSynthesisUtterance(caption);
    speechSynthesis.speak(utterance);
  };

  // Function to handle copying the caption to clipboard
  const handleCopy = async () => {
    if (result?.caption) {
      await navigator.clipboard.writeText(result.caption);
      setCopied(true);

      // Reset back after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Trigger the speak function once the component renders with result
  useEffect(() => {
    if (result?.caption) {
      speakCaption(result.caption);
    }
  }, [result]);

  return (
    <div>
      <section className="rounded-2xl border bg-white shadow-sm p-5">
        <h3 className="font-medium mb-3">Result</h3>

        {!result ? (
          <div className="text-sm text-gray-600">
            Caption and hosted image will appear here after processing.
          </div>
        ) : (
          <div className="space-y-4">
            {/* Caption with Animation */}
            <motion.div
              className="rounded-xl border bg-gray-50 px-3 py-2 flex justify-between items-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <p className="text-sm text-gray-800 leading-relaxed pr-3">
                {result.caption}
              </p>
              <button
                onClick={handleCopy}
                className="text-xs bg-gray-200 cursor-pointer border hover:bg-gray-300 px-2 py-1 rounded-md"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </motion.div>

            {/* Image with Animation */}
            <motion.figure
              className="rounded-xl border bg-gray-50 p-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <img
                src={result.image}
                alt="Uploaded"
                className="w-full max-h-[360px] object-contain rounded-lg"
              />
            </motion.figure>
          </div>
        )}
      </section>
    </div>
  );
};

export default ResultCard;
