import React from 'react'

export const Trial = () => {
  return (
    <section className='bg-white py-20 px-6'>
      <div className='container mx-auto'>
        {/* Main Green Container */}
        <div 
          className='relative bg-[#D0FF00] rounded-[40px] overflow-visible flex items-center'
          style={{
            width: '1207px',
            height: '564px',
            margin: '0 auto'
          }}
        >
          
          {/* Left Content Area */}
          <div className='absolute left-[80px] top-[120px] max-w-[550px] z-10'>
            <h3 className='text-7xl font-black mb-6 text-black leading-[1.1]'>
              Try it for free
            </h3>
            <p className='text-black text-lg mb-12 leading-relaxed'>
              Loreum Ipsum the blocks & components you need to create a truly professional website, landing page or admin panel for your SaaS.
            </p>
            
            {/* Buttons */}
            <div className='flex gap-4'>
              <button className='px-10 py-4 bg-black text-white font-bold rounded-full hover:bg-gray-800 transition text-base'>
                Start Today
              </button>
              <button className='px-10 py-4 border-[3px] border-black bg-[#D0FF00] text-black font-bold rounded-full hover:bg-black hover:text-white transition text-base'>
                Explore Feature
              </button>
            </div>
          </div>

          {/* Right Side - Woman Image */}
          <div className='absolute right-0 bottom-0'>
            <img 
              src="./woman.png" 
              alt="Woman with basketball"  
              style={{
                width: '422.96px',
                height: '564px',
                objectFit: 'contain'
              }}
            />
            
            
            <div 
              className='absolute bg-white text-black px-6 py-3 rounded-full shadow-xl font-semibold w-[192.39px] h-[58.92px] left-[12px] rotate-7'
              style={{
                top: '70px',
                right: '180px',
                transform: 'rotate(14.8deg)',
                fontSize: '15px',
                whiteSpace: 'nowrap',
                zIndex: 20
              }}
            >
              Hey, it's free trial !
            </div>
          </div>

                  
        </div>
      </div>
    </section>
  )
}