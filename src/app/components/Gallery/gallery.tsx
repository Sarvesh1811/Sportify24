import React from 'react'

export const Gallery = () => {

    const images = [
        '/gallery/gallery1.png',
        '/gallery/gallery2.png',
        '/gallery/gallery3.png',
        '/gallery/gallery4.png',
        '/gallery/gallery5.png',
        '/gallery/gallery6.png',
        '/gallery/gallery7.png',
        '/gallery/gallery8.png',
        '/gallery/gallery9.png',
        
    ]
  return (
    <section className='bg-white py-16 px-4 sm:px-8 lg:px-16'>
        
            < h2 className='text-4xl font-bold text-gray-900 text-center mb-12'>
                Our Photo Gallery
            </h2>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                {images.map((src, index) => (
                    <div key={index} className='overflow-hidden rounded-xl shadow-lg border border-gray-200'>
                        <img src={src} alt={`image ${index + 1}`}
                        width={400}
                        height={300} 
                        className='w-full h-[250px] object-cover transition-transform duration-300 hover:scale-105'
                        />
                    </div>
                ))}
            </div>
        
    </section>
  )
}
