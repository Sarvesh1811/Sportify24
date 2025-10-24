import React from "react";

const Header = () => {
  return (
    <>
      <nav className="w-full h-[80px] bg-white shadow-[0px_4px_18px_0px_#007AFF38] flex items-center justify-between px-[-56px] fixed top-0 left-0 z-50"
      style={{opacity: 1, transform: 'rotate(0deg)'}}
      >
       
        <div
  className="absolute top-[18px] left-[56px] w-[113px] h-[44px] bg-[#EDF2F9] rounded-5xl flex items-center justify-center text-[#000] text-lg font-semibold font-poppins gap-[10px] p-[10px] opacity-100"
  style={{ transform: 'rotate(0deg)' }}
>
  Sportify24
</div>


        <div className="absolute top-[28px] left-[555px] w-[330px] h-[24px] opacity-100">
  <ul className="flex justify-between items-center text-black text-base font-medium font-poppins">
    <li>Home</li>
    <li>About</li>
    <li>Sports</li>
    <li>Gallery</li>
  </ul>
</div>


        
          <button
  className="absolute top-[17px] left-[1243px] w-[141px] h-[46px] bg-[#007AFF] rounded-[44px] px-[10px] flex items-center justify-center gap-[10px] text-white font-semibold text-sm font-poppins shadow-md hover:bg-[#0063cc] transition-all duration-300"
>
  Contact Us
</button>

        
      </nav>
    </>
  );
};

export default Header;
