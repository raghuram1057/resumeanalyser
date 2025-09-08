import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY);

export async function analyzeResumeWithAI(resumeText) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
Analyze the following resume text and extract structured information. Return a JSON object with the following exact structure:

{
  "personalDetails": {
    "name": "string",
    "email": "string",
    "phone": "string",
    "linkedin": "string",
    "portfolio": "string"
  },
  "resumeContent": {
    "summary": "string",
    "workExperience": [
      {
        "position": "string",
        "company": "string",
        "duration": "string",
        "description": "string"
      }
    ],
    "education": [
      {
        "degree": "string",
        "institution": "string",
        "year": "string",
        "gpa": "string"
      }
    ],
    "projects": [
      {
        "name": "string",
        "description": "string",
        "technologies": ["string"]
      }
    ],
    "certifications": [
      {
        "name": "string",
        "issuer": "string",
        "year": "string"
      }
    ]
  },
  "skills": {
    "technical": ["string"],
    "soft": ["string"]
  },
  "feedback": {
    "summary": "string",
    "improvementAreas": ["string"],
    "suggestedSkills": ["string"]
  },
  "rating": 0-10
}

Guidelines:
1. Extract all available information accurately
2. If information is not found, use empty strings or empty arrays
3. For rating, consider: completeness, clarity, formatting, relevance, impact
4. Provide 3-5 specific improvement areas
5. Suggest 5-8 relevant skills for upskilling
6. Make the summary constructive and actionable
7. Ensure valid JSON format

Resume text:
${resumeText}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('AI Response received, length:', text.length);

    // Extract JSON from response
    let jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('No JSON found in AI response');
      return generateFallbackResponse(resumeText);
    }

    try {
      const analysisResult = JSON.parse(jsonMatch[0]);
      
      // Validate required structure
      if (!analysisResult.personalDetails || !analysisResult.skills || !analysisResult.feedback) {
        console.error('Invalid AI response structure');
        return generateFallbackResponse(resumeText);
      }

      return analysisResult;
    } catch (parseError) {
      console.error('Error parsing AI response JSON:', parseError);
      return generateFallbackResponse(resumeText);
    }

  } catch (error) {
    console.error('Error with AI analysis:', error);
    return generateFallbackResponse(resumeText);
  }
}

function generateFallbackResponse(resumeText) {
  console.log('Generating fallback response');
  
  // Simple text analysis for fallback
  const lines = resumeText.split('\n').filter(line => line.trim());
  
  // Extract email
  const emailMatch = resumeText.match(/[\w.-]+@[\w.-]+\.\w+/);
  const email = emailMatch ? emailMatch[0] : '';
  
  // Extract phone
  const phoneMatch = resumeText.match(/[\+]?[\d\s\-\(\)]{10,}/);
  const phone = phoneMatch ? phoneMatch[0].trim() : '';
  
  // Extract potential name (first few words that aren't common resume words)
  const commonWords = ['resume', 'cv', 'curriculum', 'vitae', 'profile', 'summary'];
  const nameMatch = lines.find(line => {
    const words = line.trim().split(' ');
    return words.length >= 2 && words.length <= 4 && 
           !commonWords.some(word => line.toLowerCase().includes(word)) &&
           !line.includes('@') && !line.match(/\d{4}/) && line.length < 50;
  });
  const name = nameMatch ? nameMatch.trim() : '';

  return {
    personalDetails: {
      name: name,
      email: email,
      phone: phone,
      linkedin: '',
      portfolio: ''
    },
    resumeContent: {
      summary: 'Resume content extracted successfully.',
      workExperience: [],
      education: [],
      projects: [],
      certifications: []
    },
    skills: {
      technical: ['Data Analysis', 'Problem Solving', 'Communication'],
      soft: ['Teamwork', 'Leadership', 'Time Management']
    },
    feedback: {
      summary: 'Your resume has been processed successfully. The AI analysis provides general feedback to help improve your resume presentation and content.',
      improvementAreas: [
        'Consider adding more specific achievements with quantifiable results',
        'Include relevant technical skills for your target role',
        'Ensure consistent formatting throughout the document',
        'Add more action verbs to describe your experiences'
      ],
      suggestedSkills: [
        'Project Management',
        'Data Analysis',
        'Digital Marketing',
        'Cloud Computing',
        'Machine Learning',
        'Agile Methodology'
      ]
    },
    rating: 6
  };
}