import React from 'react';
import { ArrowLeft, User, Mail, Phone, Globe, Star, Award, Briefcase, GraduationCap, Code, Heart, TrendingUp, Target, CheckCircle2 } from 'lucide-react';

const ResumeResults = ({ results, onBack }) => {
  const { personalDetails, resumeContent, skills, feedback, rating } = results;

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-green-600 bg-green-100';
    if (rating >= 6) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const getRatingStars = (rating) => {
    return Array.from({ length: 10 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Upload</span>
        </button>
        <div className="text-right">
          <p className="text-sm text-gray-500">Analysis completed</p>
          <p className="text-xs text-gray-400">{new Date().toLocaleString()}</p>
        </div>
      </div>

      {/* Rating Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Resume Analysis Complete</h2>
          <div className="inline-flex items-center space-x-3 mb-6">
            <div className={`text-4xl font-bold px-4 py-2 rounded-xl ${getRatingColor(rating)}`}>
              {rating}/10
            </div>
            <div className="flex space-x-1">
              {getRatingStars(rating)}
            </div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {feedback.summary}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Personal Details */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Personal Details</h3>
          </div>
          <div className="space-y-4">
            {personalDetails.name && (
              <div className="flex items-center space-x-3">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-gray-900 font-medium">{personalDetails.name}</span>
              </div>
            )}
            {personalDetails.email && (
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{personalDetails.email}</span>
              </div>
            )}
            {personalDetails.phone && (
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600">{personalDetails.phone}</span>
              </div>
            )}
            {personalDetails.linkedin && (
              <div className="flex items-center space-x-3">
                <Globe className="w-4 h-4 text-gray-400" />
                <a href={personalDetails.linkedin} className="text-blue-600 hover:underline truncate">
                  LinkedIn Profile
                </a>
              </div>
            )}
            {personalDetails.portfolio && (
              <div className="flex items-center space-x-3">
                <Globe className="w-4 h-4 text-gray-400" />
                <a href={personalDetails.portfolio} className="text-blue-600 hover:underline truncate">
                  Portfolio
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Skills</h3>
          </div>
          <div className="space-y-4">
            {skills.technical && skills.technical.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center space-x-2">
                  <Code className="w-4 h-4" />
                  <span>Technical Skills</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.technical.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {skills.soft && skills.soft.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-2 flex items-center space-x-2">
                  <Heart className="w-4 h-4" />
                  <span>Soft Skills</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skills.soft.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Suggested Skills */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Suggested Skills</h3>
          </div>
          <div className="space-y-3">
            {feedback.suggestedSkills && feedback.suggestedSkills.map((skill, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                <Target className="w-4 h-4 text-orange-600 flex-shrink-0" />
                <span className="text-gray-900 text-sm">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Resume Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Work Experience */}
        {resumeContent.workExperience && resumeContent.workExperience.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Work Experience</h3>
            </div>
            <div className="space-y-4">
              {resumeContent.workExperience.map((job, index) => (
                <div key={index} className="border-l-2 border-green-200 pl-4">
                  <h4 className="font-medium text-gray-900">{job.position}</h4>
                  <p className="text-green-600 text-sm">{job.company}</p>
                  <p className="text-gray-500 text-sm">{job.duration}</p>
                  {job.description && (
                    <p className="text-gray-600 text-sm mt-2">{job.description}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {resumeContent.education && resumeContent.education.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Education</h3>
            </div>
            <div className="space-y-4">
              {resumeContent.education.map((edu, index) => (
                <div key={index} className="border-l-2 border-indigo-200 pl-4">
                  <h4 className="font-medium text-gray-900">{edu.degree}</h4>
                  <p className="text-indigo-600 text-sm">{edu.institution}</p>
                  <p className="text-gray-500 text-sm">{edu.year}</p>
                  {edu.gpa && (
                    <p className="text-gray-600 text-sm">GPA: {edu.gpa}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Improvement Areas */}
      {feedback.improvementAreas && feedback.improvementAreas.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Areas for Improvement</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {feedback.improvementAreas.map((area, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 bg-red-50 rounded-lg">
                <Target className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-900 text-sm">{area}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects & Certifications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Projects */}
        {resumeContent.projects && resumeContent.projects.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Projects</h3>
            </div>
            <div className="space-y-4">
              {resumeContent.projects.map((project, index) => (
                <div key={index} className="border-l-2 border-yellow-200 pl-4">
                  <h4 className="font-medium text-gray-900">{project.name}</h4>
                  <p className="text-gray-600 text-sm mt-1">{project.description}</p>
                  {project.technologies && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {resumeContent.certifications && resumeContent.certifications.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-teal-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Certifications</h3>
            </div>
            <div className="space-y-3">
              {resumeContent.certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-teal-50 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{cert.name}</p>
                    {cert.issuer && (
                      <p className="text-teal-600 text-xs">{cert.issuer}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeResults;