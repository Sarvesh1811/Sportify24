import React from "react";

export const Facilities = () => {
  const facilities = [
    { label: "Sport Equipment", icon: "sport.png" },
    { label: "Meals", icon: "meals.png" },
    { label: "Lockers", icon: "lockers.png" },
    { label: "Parking", icon: "Parking.png" },
    { label: "Shower", icon: "Shower.png" },
    { label: "Gym", icon: "gym.png" },
    { label: "Training Rooms", icon: "training.png" },
    { label: "Cafeteria", icon: "cafe.png" },
  ];

  return (
    <section className="relative flex justify-center items-center min-h-screen bg-white py-40">
      
      <div className="relative bg-[#141A24] rounded-[36px] w-[1102px] h-[940px]">
        
        
        <div className="flex justify-center mb-15">
          <div className="bg-[#E2E8F0] w-[152px] h-[44px] gap-[10px] p-[10px] rounded-[32px] mt-20  px-5 py-2">
            <span className="text-[#007AFF] text-sm py-2 px-6  font-semibold">
              Facilities
            </span>
          </div>
        </div>

        
        <h2 className="text-[72px] font-bold text-center text-white mb-20 flex items-center justify-center gap-6 ">
  <img src="./group.png" alt="" className="w-[70px] h-auto" />
  <span>World-Class Facilities<br />for Every Athlete!</span>
  <img src="./group.png" alt="" className="w-[70px] h-auto" />
</h2>


        
        {/* <div className="flex items-center justify-center gap-8 mb-16">
          <img src="./group.png" alt="" /> 
          <img src="./group.png" alt="" />
        </div> */}

       
        <div className="flex justify-between mb-12">
          {facilities.slice(0, 4).map((item, index) => (
            <div key={index} className="relative w-48 h-56">
              
              <div className="absolute top-[-10px] w-[220.84px] h-[210.22px] bg-[#007AFF] rounded-[24px]"></div>
              
              
              <div className="absolute left-[-18px] border-[1px]  w-[220.84px] h-[210.22px] bg-white rounded-[24px] flex flex-col items-center justify-between p-6">
              
                <div className="flex-1 flex items-center justify-center">
                  <img 
                    src={`/facilties/${item.icon}`} 
                    alt={item.label}
                    className="h-20 w-20 object-contain"
                  />
                </div>
                
                <h3 className="text-[#333333] font-semibold text-sm text-center mt-4">{item.label}</h3>
              </div>
            </div>
          ))}
        </div>

        
        <div className="flex justify-between">
          {facilities.slice(4, 8).map((item, index) => (
            <div key={index} className="relative w-48 h-56">
              
              <div className="absolute top-[-10px] w-[220.84px] h-[210.22px] bg-[#007AFF] rounded-[24px]"></div>
              
              
              <div className="absolute left-[-18px] border-[1px]  w-[220.84px] h-[210.22px] bg-white rounded-[24px] flex flex-col items-center justify-between p-6">
                
                <div className="flex-1 flex items-center justify-center">
                  <img 
                    src={`/facilties/${item.icon}`} 
                    alt={item.label}
                    className="h-20 w-20 object-contain"
                  />
                </div>
                
                <h3 className="text-[#333333] font-semibold text-sm text-center mt-4">{item.label}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};