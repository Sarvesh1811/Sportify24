import React from "react";

export const Section = () => {
  return (
    <>
      <section className="bg-white  px-26 relative overflow-hidden ">
       
        <div className="absolute bg-[#D0FF00] w-[767px] h-[187px] top-[651px] left-[-2px] rounded-tr-[93.5px] flex justify-center items-center gap-16 z-10">
          <img src="./bat.png" alt="" className="h-[123px] w-[65px]" />
          <img src="./girl.png" alt="" className="h-[123px] w-[65px]" />
          <img src="./foot.png" alt="" className="h-[108.78px] w-[72.35px]" />
          <img src="./rack.png" alt="" className="h-[113.21px] w-[98.32px]" />
          <img src="./karate.png" alt="" className="h-[104px] w-[74px]" />
        </div>

        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
  <div
  className="space-y-[46px] -mb-100 text-center md:text-left w-[601px] h-[384px]  relative top-[181px] left-[8px]"
>
  <h1 className="w-[601px] h-[150px] font-lato font-bold text-[72px] leading-[100%] text-black tracking-[0px] text-center md:text-left">
    Your 24/7 Hub for <span className="text-[#007AFF]">Sports</span> & Fitness!
  </h1>

  <div className="w-[567px] h-[56px] flex items-center gap-[17px]">
    <img src="Image.png" alt="icon" className="w-[120px] h-[53px]" />
    <p className="text-gray-900 font-plusjakarta text-[18px] leading-[28px] font-normal">
      Explore a variety of indoor and outdoor sports, world-class facilities, and unmatched experiences.
    </p>
  </div>

  <div className="w-[396px] h-[64px] flex items-center justify-between gap-[18px]">
    <button className="bg-[#007AFF] w-[189px] h-[64px] text-white font-poppins rounded-[44px] p-[10px] hover:bg-blue-600 transition duration-300 cursor-pointer">
      JOIN NOW
    </button>
    <button className="w-[189px] h-[64px] border-[2px] border-[#007AFF] text-[#007AFF] font-poppins rounded-[44px] p-[10px] hover:bg-gray-300 transition duration-300 cursor-pointer">
      Book a Visit
    </button>
  </div>
</div>

</div>


         

         
         <div className="relative w-[730px] h-[805px] top-[56px] left-[691px]"
  
>
  
  <img
    src="./slight.png"
    alt="Blue Block"
    className="absolute bottom-0 left-0 w-[800px] h-[400px] object-cover rounded-tl-[60px] z-10"
  />

  
  <img
    src="./light.png"
    alt="Zigzag Pattern"
    className="absolute bottom-0 left-0 w-[950px] h-[380px] object-cover z-20"
  />

  
  <img
    src="./blue.png"
    alt="Accent Shape"
    className="absolute bottom-0 left-0 w-[1200px] h-[360px] object-cover rounded-tl-[60px] z-30"
  />

  
  <img
    src="./air.png"
    alt="Athlete"
    className="relative z-40 w-full h-full object-contain"
  />

  
</div>
      </section>
    </>
  );
};