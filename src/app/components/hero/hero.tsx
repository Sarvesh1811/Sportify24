import React from 'react';

export const Hero = () => {
  return (
    <section className="py-20 bg-white flex flex-col md:flex-row items-center justify-center gap-12 px-8">
      
      
      <div className="w-[392px] h-[580px] top-[1915px] left-[53px] gap-[32px]">
        <img src="./sp.png" alt="logo" className="w-154px h-102px mb-6" />
        <h2 className="text-4xl font-extrabold text-gray-900 leading-tight mb-4">
          Explore a World of Sports at Sportify24
        </h2>
        <p className="text-gray-700 mb-8 text-lg">
          From thrilling indoor games to action-packed outdoor adventures, we have something for everyone.
        </p>
        <button className="bg-[#007AFF] hover:bg-blue-700 text-white w-[372px] h-[64px] rounded-[44px] p-[10px] gap-[10px]">
          Book NOW
        </button>
      </div>


      <div className="grid md:grid-cols-2 gap-8">
        
        
        <div className="relative rounded-[32px] overflow-hidden shadow-lg  hover:scale-105 transition-transform duration-300">
          <img src="./indoor.png" alt="Indoor Sports" className="w-[476px] h-[672px] object-cover" />
          <div className="absolute inset-0 bg-opacity-10 flex flex-col justify-end p-6">
            <h3 className="text-white text-3xl w-[117px] h-[54px] t-[19px] l-[28px] py-155">Indoor</h3>
            <div className="absolute top-[310px] left-[16px] w-[206px] h-[324px] opacity-100">
  <ul className="text-white text-base leading-relaxed space-y-2 font-medium">
    <li>Badminton</li>
    <li>Table Tennis</li>
    <li>Squash</li>
    <li>Basketball</li>
    <li>Indoor Cricket</li>
    <li>Swimming</li>
    <li>Gymnastics</li>
    <li>Yoga</li>
    <li>Martial Arts</li>
  </ul>
</div>

          </div>
        </div>

        <div className="relative rounded-[32px] overflow-hidden shadow-lg  hover:scale-105 transition-transform duration-300">
          <img src="./outdoor.png" alt="Outdoor Sports" className="w-[476px] h-[672px] object-cover" />
          <div className="absolute inset-0 bg-opacity-10 flex flex-col justify-end p-6">
            <h3 className="text-white text-3xl w-[117px] h-[54px] t-[19px] l-[28px] py-155">Outdoor</h3>
            <div className="absolute top-[310px] left-[16px] w-[206px] h-[324px] opacity-100">
  <ul className="text-white text-base leading-relaxed space-y-2 font-medium">
              <li>Football</li>
              <li>Cricket</li>
              <li>Tennis</li>
              <li>Basketball</li>
              <li>Volleyball</li>
              <li>Track & Field</li>
              <li>Cycling</li>
              <li>Archery</li>
              <li>Golf</li>
            </ul>
</div>

          </div>
        </div>
        {/* <div className="relative rounded-[32px] overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 ">
          <img src="./outdoor.png" alt="Outdoor Sports" className="w-[426px] h-[672px] " />
          <div className="absolute inset-0  bg-opacity-10 flex flex-col justify-end p-6">
            <h3 className="text-white text-3xl w-[117px] h-[54px] t-[19px] l-[28px] py-155">Outdoor</h3>
            <div className="absolute top-[310px] left-[16px] w-[206px] h-[324px] opacity-100">
            <ul className="text-white text-base leading-relaxed space-y-2 font-medium">
              <li>Football</li>
              <li>Cricket</li>
              <li>Tennis</li>
              <li>Basketball</li>
              <li>Volleyball</li>
              <li>Track & Field</li>
              <li>Cycling</li>
              <li>Archery</li>
              <li>Golf</li>
            </ul>
            </div>
          </div>
        </div> */}

      </div>

    </section>
  );
};
