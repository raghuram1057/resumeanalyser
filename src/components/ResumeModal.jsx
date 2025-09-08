import React from 'react';
import { X } from 'lucide-react';
import ResumeResults from './ResumeResults';

const ResumeModal = ({ resume, onClose }) => {
  // Transform database resume format to match ResumeResults expected format
  const transformedResults = {
    personalDetails: resume.personal_details || {},
    resumeContent: resume.resume_content || {},
    skills: resume.skills || {},
    feedback: resume.feedback || {},
    rating: resume.rating || 0
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={onClose} />

        {/* Modal panel */}
        <div className="inline-block w-full max-w-7xl my-8 overflow-hidden text-left align-middle transition-all transform bg-white shadow-xl rounded-2xl">
          {/* Modal header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Resume Analysis Details</h3>
              <p className="text-sm text-gray-500">
                {resume.filename} • Analyzed on {new Date(resume.created_at).toLocaleDateString()}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal content */}
          <div className="px-6 py-6 max-h-[80vh] overflow-y-auto">
            <ResumeResults results={transformedResults} onBack={onClose} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;