# Resume Analyzer - Full-Stack AI-Powered Application

A comprehensive full-stack web application that analyzes resumes using AI and provides detailed feedback for improvement. Built with React.js frontend, Node.js backend, and Google Gemini AI integration.

## 🚀 Features

### Core Functionality
- **PDF Resume Upload**: Drag & drop or click to upload PDF resumes
- **AI-Powered Analysis**: Uses Google Gemini AI for intelligent resume parsing
- **Structured Data Extraction**: Extracts personal details, experience, education, skills, and more
- **Smart Feedback**: Provides resume rating (1-10) and improvement suggestions
- **Skill Recommendations**: AI suggests relevant skills for upskilling
- **Historical Viewer**: View all previously analyzed resumes in a clean table
- **Detailed Modal**: Click to view full analysis details for any historical resume

### Technical Features
- **React.js Frontend**: Modern, responsive UI with Tailwind CSS
- **Node.js Backend**: RESTful API with Express.js
- **SQLite Database**: Stores all resume analyses locally
- **PDF Processing**: Extracts text content from PDF files
- **Error Handling**: Comprehensive error handling throughout the application
- **File Validation**: Only accepts PDF files with size limits
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## 🛠 Technology Stack

### Frontend
- React.js 18
- Tailwind CSS
- Lucide React (icons)
- Axios (HTTP client)
- Vite (build tool)

### Backend
- Node.js
- Express.js
- SQLite3 (database)
- Multer (file uploads)
- PDF-Parse (PDF text extraction)
- Google Generative AI (Gemini)

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Google AI API Key

### 1. Clone the Repository
\`\`\`bash
git clone <repository-url>
cd resume-analyzer
\`\`\`

### 2. Install Dependencies
\`\`\`bash
# Install root dependencies and server dependencies
npm run setup
\`\`\`

### 3. Environment Configuration
Create a \`.env\` file in the \`server\` directory:
\`\`\`env
GOOGLE_AI_API_KEY=your_google_ai_api_key_here
CLIENT_URL=http://localhost:5173
PORT=3001
\`\`\`

**Getting Google AI API Key:**
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key to your \`.env\` file

### 4. Start the Application
\`\`\`bash
# Start both frontend and backend
npm run dev
\`\`\`

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## 🎯 Usage Guide

### Live Resume Analysis
1. Navigate to the "Live Resume Analysis" tab
2. Upload a PDF resume using drag & drop or file picker
3. Click "Analyze Resume" to start the AI processing
4. View the comprehensive analysis results including:
   - Personal details extraction
   - Skills categorization (technical & soft)
   - Work experience and education parsing
   - AI-generated feedback and rating
   - Suggested skills for improvement

### Historical Viewer
1. Navigate to the "Historical Viewer" tab
2. Browse all previously analyzed resumes in a table format
3. Use the search bar to filter by name, email, or filename
4. Click "View Details" on any row to see the full analysis
5. The detailed modal shows the same comprehensive view as the live analysis

## 🏗 Project Structure

\`\`\`
resume-analyzer/
├── src/                          # React frontend
│   ├── components/
│   │   ├── LiveAnalysis.jsx      # Main upload and analysis component
│   │   ├── ResumeResults.jsx     # Results display component
│   │   ├── HistoricalViewer.jsx  # Historical resumes table
│   │   └── ResumeModal.jsx       # Modal for historical details
│   ├── utils/
│   │   └── api.js                # Axios configuration
│   ├── App.jsx                   # Main app component
│   └── main.tsx                  # App entry point
├── server/                       # Node.js backend
│   ├── server.js                 # Express server setup
│   ├── database.js               # SQLite database configuration
│   ├── aiService.js              # Google AI integration
│   ├── uploads/                  # Temporary file storage
│   └── resume_analyzer.db        # SQLite database file
├── sample_data/                  # Sample PDF files for testing
├── screenshots/                  # Application screenshots
└── README.md                     # This file
\`\`\`

## 🔧 API Endpoints

### POST /api/analyze-resume
- Uploads and analyzes a PDF resume
- Returns structured analysis data
- Saves analysis to database

### GET /api/resumes
- Retrieves all analyzed resumes
- Returns summary data for table display

### GET /api/resumes/:id
- Retrieves detailed analysis for specific resume
- Returns complete analysis data

### GET /api/health
- Health check endpoint
- Returns server status

## 📊 Database Schema

\`\`\`sql
CREATE TABLE resumes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  filename TEXT NOT NULL,
  personal_details TEXT,     -- JSON string
  resume_content TEXT,       -- JSON string
  skills TEXT,              -- JSON string
  feedback TEXT,            -- JSON string
  rating INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
\`\`\`

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with gradient accents
- **Responsive Layout**: Optimized for all screen sizes
- **Loading States**: Visual feedback during processing
- **Error Handling**: User-friendly error messages
- **Interactive Elements**: Hover effects and smooth transitions
- **Accessibility**: Proper contrast ratios and keyboard navigation

## 🚀 Deployment

### Frontend (Netlify/Vercel)
1. Build the frontend: \`npm run build\`
2. Deploy the \`dist\` folder to your hosting provider
3. Update API URL in environment variables

### Backend (Railway/Heroku)
1. Create a new app on your platform
2. Set environment variables
3. Deploy the \`server\` directory
4. Ensure database persistence

## 🧪 Testing

### Sample Data
- Use the provided sample PDFs in \`sample_data/\` folder
- Test various resume formats and structures
- Verify AI analysis accuracy and feedback quality

### Manual Testing Checklist
- [ ] PDF upload functionality
- [ ] AI analysis processing
- [ ] Data extraction accuracy
- [ ] Database storage
- [ ] Historical viewing
- [ ] Modal functionality
- [ ] Search and filtering
- [ ] Error handling
- [ ] Responsive design

## 🔒 Security Features

- **File Validation**: Only PDF files accepted
- **File Size Limits**: 10MB maximum file size
- **Input Sanitization**: Proper data validation
- **CORS Configuration**: Secure cross-origin requests
- **Error Handling**: No sensitive data exposure

## 🎯 Future Enhancements

- **User Authentication**: Multi-user support
- **Resume Templates**: Downloadable improved resume versions
- **Comparison Tool**: Compare multiple resumes
- **Export Functionality**: PDF/Word export of analysis
- **Advanced Analytics**: Trend analysis and insights
- **Integration APIs**: Job board integrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋‍♂️ Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the sample data and screenshots

---

**Made with ❤️ using React, Node.js, and Google AI**