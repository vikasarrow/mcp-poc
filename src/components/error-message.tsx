"use client";

import { Button } from "ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

interface ErrorMessageProps {
  onRetry: () => void;
}

export const ErrorMessage = ({ onRetry }: ErrorMessageProps) => {
  return (
    <motion.div
      className="w-full max-w-3xl mx-auto px-4"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-4 p-4 rounded-lg border border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30">
        <div className="flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-red-500" />
          <h3 className="text-sm font-medium text-red-800 dark:text-red-300">
            Something went wrong
          </h3>
        </div>
        
        <p className="text-sm text-red-700 dark:text-red-200">
          The assistant encountered an error while processing your request. This could be due to a temporary issue.
        </p>
        
        <div className="flex justify-end">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onRetry}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 border-red-200 hover:border-red-300 hover:bg-red-50 dark:text-red-400 dark:border-red-800 dark:hover:border-red-700 dark:hover:bg-red-950/50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Retry
          </Button>
        </div>
      </div>
    </motion.div>
  );
};
