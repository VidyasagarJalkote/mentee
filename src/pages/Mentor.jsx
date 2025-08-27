import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Sample mentor data
const mentorsData = [
  {
    id: 1,
    name: "Dr. Sarah Smith",
    title: "Senior Software Engineer",
    company: "Tech Solutions Inc.",
    expertise: ["Web Development", "Machine Learning", "Cloud Computing"],
    education: "PhD in Computer Science, MIT",
    email: "sarah.smith@techsolutions.com",
    bio: "10+ years of experience in software development and mentoring junior developers. Specialized in React and Node.js architectures.",
    avatar: "/assets/images/avatar1.jpg",
    rating: 4.8,
    sessionsCompleted: 124
  },
  {
    id: 2,
    name: "Prof. John Davis",
    title: "Professor of Computer Science",
    company: "Stanford University",
    expertise: ["Algorithms", "Data Structures", "Distributed Systems"],
    education: "PhD in Computer Engineering, Stanford",
    email: "john.davis@stanford.edu",
    bio: "15 years of teaching experience with focus on fundamental computer science concepts. Published author of 3 textbooks.",
    avatar: "/assets/images/avatar2.jpg",
    rating: 4.9,
    sessionsCompleted: 215
  }
];

export default function Mentor() {
  const { mentorId } = useParams();
  const [selectedMentor, setSelectedMentor] = useState(null);

  React.useEffect(() => {
    if (mentorId) {
      const mentor = mentorsData.find(m => m.id === parseInt(mentorId));
      setSelectedMentor(mentor);
    }
  }, [mentorId]);

  if (selectedMentor) {
    return <MentorProfile mentor={selectedMentor} />;
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-dark-500">My Mentor</h2>
        <p className="text-gray-600">Your dedicated guidance expert</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mentorsData.map(mentor => (
          <MentorCard 
            key={mentor.id} 
            mentor={mentor} 
            onClick={() => setSelectedMentor(mentor)}
          />
        ))}
      </div>
    </div>
  );
}

function MentorCard({ mentor, onClick }) {
  return (
    <div 
      className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center space-x-4">
        <img 
          src={mentor.avatar} 
          alt={mentor.name} 
          className="h-12 w-12 rounded-full border-2 border-primary-200"
        />
        <div>
          <h3 className="font-medium text-dark-500">{mentor.name}</h3>
          <p className="text-sm text-gray-600">{mentor.title} at {mentor.company}</p>
          <div className="flex items-center mt-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${i < Math.floor(mentor.rating) ? 'fill-current' : 'fill-none stroke-current stroke-1'}`}
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-xs text-gray-500 ml-1">({mentor.rating})</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MentorProfile({ mentor }) {
  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-dark-500">Mentor Profile</h2>
          <p className="text-gray-600">Detailed information about your mentor</p>
        </div>
        <Link 
          to="/mentor" 
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
        >
          Back to List
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Mentor Summary */}
        <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full border-4 border-primary-200 overflow-hidden mb-4">
              <img src={mentor.avatar} alt={mentor.name} className="w-full h-full object-cover" />
            </div>
            <h3 className="text-xl font-bold text-dark-500">{mentor.name}</h3>
            <p className="text-gray-600 text-center">{mentor.title} at {mentor.company}</p>
            
            <div className="flex items-center mt-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(mentor.rating) ? 'fill-current' : 'fill-none stroke-current stroke-1'}`}
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-1">({mentor.rating})</span>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-500">Sessions Completed</p>
              <p className="text-xl font-bold text-primary-600">{mentor.sessionsCompleted}</p>
            </div>
          </div>
        </div>

        {/* Mentor Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-dark-500 mb-4">Professional Information</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Education</p>
                <p className="font-medium">{mentor.education}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{mentor.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Bio</p>
                <p className="font-medium text-gray-700 mt-1">{mentor.bio}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-dark-500 mb-4">Areas of Expertise</h3>
            <div className="flex flex-wrap gap-2">
              {mentor.expertise.map(skill => (
                <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-600 text-sm rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-dark-500 mb-4">Schedule a Session</h3>
            <div className="flex space-x-4">
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                Request Meeting
              </button>
              <button className="px-4 py-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors">
                View Availability
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}