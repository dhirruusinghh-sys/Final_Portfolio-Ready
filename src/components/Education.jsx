import React from 'react';

const Education = () => {
  const eduData = [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "NRI Institute of Information Science and Technology, Bhopal",
      year: "Graduated: 2026",
      score: "SGPA: 9.27/10 | CGPA: 7.50/10",
      active: true
    },
    {
      degree: "Intermediate",
      institution: "Board of Secondary Education",
      year: "2022",
      score: "Percentage: 64.66%",
      active: false
    },
    {
      degree: "Matriculation",
      institution: "Board of Secondary Education",
      year: "2020",
      score: "Percentage: 69.09%",
      active: false
    }
  ];

  return (
    <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">EDUCATION.</h2>
      </div>

      <div className="relative border-l-2 border-gray-200 ml-4 md:ml-0">
        {eduData.map((edu, index) => (
          <div key={index} className="mb-12 ml-8 relative group">
            {/* Timeline dot */}
            <span className={`absolute -left-[41px] top-1 flex items-center justify-center w-5 h-5 rounded-full ring-4 ring-white ${edu.active ? 'bg-spidy-red scale-125' : 'bg-gray-300 group-hover:bg-gray-400'} transition-all`}></span>
            
            <div className="bg-white p-6 md:p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-4">
                <h3 className="text-xl md:text-2xl font-bold text-primary-black">{edu.degree}</h3>
                <span className="text-sm font-bold tracking-widest text-spidy-red px-3 py-1 bg-red-50 rounded-full w-fit">
                  {edu.year}
                </span>
              </div>
              <h4 className="text-lg font-serif italic text-gray-600 mb-4">{edu.institution}</h4>
              <p className="text-primary-black font-semibold bg-gray-50 inline-block px-4 py-2 rounded-md border border-gray-200">
                {edu.score}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
