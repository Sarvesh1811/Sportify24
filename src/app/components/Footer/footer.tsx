import React from 'react'

export const Footer = () => {
  return (
    <footer className='bg-[#141A24] text-white pt-20 pb-10'>
        

        <div className='container mx-auto grid md:grid-cols-4 gap-8 px-6 text-sm'>
          <div>
            <h4 className='font-bold mb-4'>About Sportify</h4>
            <p className='text-white/80 mb-4'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet accumsan porta lectus ridiculus in mattis. Netus sodales in volutpat ullamcorper amet adipiscing fermentum.

            </p>
            <div className='flex gap-4'>
              <a href="#" className='hover:text-yellow-300'>Facebook</a>
              <a href="#" className='hover:text-yellow-300'>Twitter</a>
              <a href="#" className='hover:text-yellow-300'>Instagram</a>
            </div>
          </div>

          <div className='pl-20'>
            <h4 className='font-bold mb-4'>Company</h4>
            <ul className='space-y-2'>
              <li><a href="#" className='hover:text-yellow-300'>About</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Sport</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Gallery</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Career</a></li>
              
              
            </ul>
          </div>

          <div>
            <h4 className='font-bold mb-4'>Help</h4>
            <ul className='space-y-2'>
              <li><a href="#" className='hover:text-yellow-300'>Customer Support</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Delivery Details</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Terms & Conditions</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Privacy Policy</a></li>
              
              
            </ul>
          </div>

          <div>
            <h4 className='font-bold mb-4'>Resources</h4>
            <ul className='space-y-2'>
              <li><a href="#" className='hover:text-yellow-300'>Free Books</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Coaching Tutorial</a></li>
              <li><a href="#" className='hover:text-yellow-300'>How to - Train</a></li>
              <li><a href="#" className='hover:text-yellow-300'>Youtube Playlist</a></li>
            </ul>
          </div>
        </div>

        <div className='mt-12 text-center text-xs text-white/80 px-6'>© 2024-2025, All Rights Reserved....Designed by - Zeplinix</div>
    </footer>
  );
}
