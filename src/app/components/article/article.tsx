import React from "react";
import Image from "next/image";

export const Article = () => {
  const stats = [
    { value: "30,000 sq.ft", label: "  Sports and fitness space" },
    { value: "15+", label: "we've got it all the Sport" },
    { value: "1,000+", label: "thriving community of athlete members." },
    { value: "50+", label: "Events Anually " },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center px-6">
        <div className="relative w-full h-[400px]">
          <img
            src="./ball.png"
            alt="Sportify24 Athlete"
            width={300}
            height={100}
            className="rounded-lg shadow-lg"
          />
          <div className="absolute top-[30px] right-0 grid grid-cols-1 gap-6">
            {stats.map((s, i) => (
              <div
                key={i}
                className="w-[361px] h-[97px] bg-[#007AFF1F] rounded-[12px] 
             flex items-center justify-start gap-4 p-4 
             shadow-sm border border-gray-200"
              >
                <h1 className="text-2xl font-extrabold text-white bg-[#007AFF] 
             w-[98px] h-[85px] flex items-center justify-center 
             rounded-[12px] p-[10px] leading-none">
                  {s.value}
                </h1>
                <p className="text-gray-700 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-blue-500 mb-4">About Us</h2>
          <p className="text-gray-700 mb-8 leading-relaxed">
            Welcome to <span className="font-semibold">Sportify24</span> – your
            24/7 hub for health, fitness, and fun! With top‑notch facilities and
            expert trainers, we offer the perfect space for indoor and outdoor
            sports at every level.
          </p>

          <h3 className="text-xl font-bold mb-4 text-black">
            Why Choose <span className="text-blue-500">Sportify24?</span>
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li>
              &#8226; <span className="font-semibold">24/7 Access:</span> Play
              anytime, day or night.
            </li>
            <li>
              &#8226;{" "}
              <span className="font-semibold">Top‑notch Facilities:</span>{" "}
              Modern courts, gyms, and training zones.
            </li>
            <li>
              {" "}
              &#8226;
              <span className="font-semibold">
                Diverse Sports Options:
              </span>{" "}
              Over 15 indoor and outdoor sports available.
            </li>
            <li>
              &#8226; <span className="font-semibold">Expert Guidance:</span>{" "}
              Certified trainers to help you excel.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};
