import React from 'react'

export const Pricing = () => {
  const plans = [
    {
      name: "Annual Membership",
      price: "35,000",
      period: "/Month",
      features: [
        "All monthly membership benefits.",
        "Priority booking for courts and fields",
        "Exclusive discounts on coaching programs and tournaments"
      ],
      buttonLabel: "Sign Up for Annual Membership!",
      featured: false
    },
    {
      name: "Daily Pass",
      price: "500",
      period: "/Day",
      features: [
        "Perfect for: Visitors or occasional players.",
        "Access: All indoor and outdoor sports",
        "fitness center, and locker rooms for a single day."
      ],
      buttonLabel: "Get Your Day Pass Now!",
      featured: true,
      badge: "Save 25%"
    },
    {
      name: "Monthly Membership",
      price: "3,500",
      period: "/Month",
      features: [
        "Unlimited access to all sports facilities.",
        "Gym and fitness center access.",
        "Free participation in community sports events"
      ],
      buttonLabel: "Join Monthly Today!",
      featured: false
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Powerful features for <span className='text-blue-600'>powerful Athletes</span>
          </h2>
          <p className='text-base text-gray-600'>Choose a plan that's right for you</p>
        </div>

        
        <div className="relative flex justify-center pb-20">
          <div className="border border-gray-300 rounded-3xl p-8 w-full max-w-6xl">
            <div className="grid gap-8 md:grid-cols-3">
              {plans.map((plan, idx) => (
                <div
                  key={plan.name}
                  className={`relative rounded-3xl p-8 transition-all flex flex-col ${
                    plan.featured
                      ? "bg-blue-600 text-white shadow-xl"
                      : "bg-white text-gray-900 border border-gray-200"
                  }`}
                >
                  
                  <div className="mb-4">
                    <h3 className={`text-2xl font-semibold ${plan.featured ? 'text-white' : 'text-black'}`}>
                      {plan.name}
                    </h3>
                  </div>

                  
                  <div className="mb-6 flex items-baseline gap-2">
                    <span className="text-5xl font-bold">₹{plan.price}</span>
                    <span className={`text-sm font-medium ${plan.featured ? 'text-blue-100' : 'text-gray-500'}`}>
                      {plan.period}
                    </span>
                  </div>

                  
                  <button
                    className={`w-full rounded-xl px-6 py-3 font-semibold transition-all text-base mb-6 ${
                      plan.featured
                        ? "bg-white text-blue-600 hover:bg-gray-100"
                        : "bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    {plan.buttonLabel}
                  </button>

                  
                  <div className="flex-grow"></div>

                  
                  <ul className={`space-y-3 ${plan.featured ? 'text-blue-50' : 'text-gray-700'}`}>
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        {plan.featured ? (
                          <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                        <span className="text-sm leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          
          {plans[1].badge && (
            <div className="absolute bottom-0 right-8 transform translate-y-full mt-4 flex items-center gap-2 text-blue-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 6l6 6m0 0l-6 6m6-6H7" />
              </svg>
              <span className="font-semibold text-lg">{plans[1].badge}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}