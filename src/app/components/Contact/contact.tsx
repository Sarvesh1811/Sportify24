import React from 'react'

export const Contact = () => {
  const interests = ["Turf", "Golf", "Cricket", "Chess", "GYM"];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex gap-0 items-start justify-center">
          
          
          <div className="relative bg-blue-600 text-white rounded-3xl overflow-visible" style={{ width: '864px', height: '585px' }}>
            
            
            <div className="absolute" style={{ width: '619.26px', height: '765.84px', top: '-79px', left: '-62px' }}>
              <img
                src="/athlete.png" 
                alt="Athlete"
                className="w-full h-full object-contain"
              />
              
              
              <div className="absolute" style={{ bottom: '40px', left: '280px' }}>
                <svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="currentColor" className="text-blue-600" strokeWidth={3}>
                  
                </svg>
              </div>
            </div>

            
            <div className="absolute flex flex-col justify-between" style={{ width: '397px', height: '390px', top: '119px', left: '418px' }}>
              
            
              <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>

              
              <div className="space-y-6 text-base">
                
                
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  <span>SaulDesign@gmail.com</span>
                </div>

              
                <div>
                  <button className="flex items-center gap-3 px-5 py-2.5 border-2 border-white rounded-xl hover:bg-white hover:text-blue-600 transition">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                    <span>+123 456 789</span>
                  </button>
                </div>

                
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span>123 Street 456 House</span>
                </div>
              </div>
            </div>
          </div>

        
          <div className="bg-white rounded-3xl shadow-lg border border-gray-200" style={{ width: '576px', height: '585px', padding: '28px 28px 28px 43px', gap: '64px' }}>
            <div className="flex flex-col h-full" style={{ gap: '24px' }}>
              
              <h3 className="text-xl font-bold text-blue-600">I'm interested in...</h3>

              
              <div className="flex flex-wrap gap-3">
                {interests.map((item, index) => (
                  <button
                    key={item}
                    className={`px-5 py-2 rounded-lg font-medium text-sm transition ${
                      index === 0
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-white text-gray-600 border border-gray-300 hover:border-blue-400"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              
              <div className="flex flex-col gap-4 flex-1">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-400 focus:border-blue-400 focus:outline-none transition text-sm"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-400 focus:border-blue-400 focus:outline-none transition text-sm"
                />
                <textarea
                  placeholder="Your message"
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-400 focus:border-blue-400 focus:outline-none transition resize-none text-sm flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition self-start"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>

      
        <div className="mt-20">
          <div className="flex items-center justify-between max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mt-20">
              Subscribe for Upcoming sports events<br />and tournaments.
            </h3>
            <button className="px-12 py-4 bg-[#D0FF00] text-gray-900 font-bold rounded-full hover:bg-lime-300 transition mt-20 shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}