import React from 'react'

export const Feed = () => {
    const feed = [
        {
            name: "Jenny Wilson",
            text: "We love Landingfolio! Our designers were using it for their projects, so we already knew what kind of design they want.",
            image: "./jenny.png",
            company: "Grower.io",
            bgColor: "bg-orange-500"
        },
        {
            name: "Devon Lane",
            text: "We love Landingfolio! Our designers were using it for their projects, so we already knew what kind of design they want.",
            image: "./devon.png",
            company: "DLDesign.co",
            bgColor: "bg-gray-300"
        }
    ]
    
    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6 text-center">
                
                
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
                    Don't just take our words
                </h2>
                <p className='text-gray-500 mb-16 text-lg'>3940+ Happy Users</p>

                
                <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {feed.map((t, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition"
                        >
                            <div className="flex">
                                
                                <div className={`w-1/3 ${t.bgColor} flex items-center justify-center`}>
                                    <img
                                        src={t.image}
                                        alt={t.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                
                                <div className="w-2/3 p-8 flex flex-col justify-between text-left">
                                    
                                    
                                    <div className="flex gap-1 text-blue-500 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                                className="w-6 h-6"
                                            >
                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                            </svg>
                                        ))}
                                    </div>

                                    
                                    <p className="text-gray-800 leading-relaxed mb-6 font-medium">
                                        "{t.text}"
                                    </p>

                                    
                                    <div>
                                        <h4 className='font-bold text-gray-900 text-lg'>{t.name}</h4>
                                        <p className='text-gray-500 text-sm'>{t.company}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}