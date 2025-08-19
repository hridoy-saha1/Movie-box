import React from 'react';

const Extra = () => {
    return (
       <section className="max-w-7xl mx-auto px-4 py-16 space-y-24">

      
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
          Why Choose SubscriptionBox?
        </h2>
        <p className="text-gray-500 mb-10 max-w-xl mx-auto">
          We're more than just a movie subscription — we deliver excitement, surprise, and personalized entertainment right to your door.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-pink-500 to-red-400 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
            <div className="text-4xl mb-4">🎞️</div>
            <h3 className="text-xl font-semibold mb-2">Curated Movie Picks</h3>
            <p>Our experts handpick top titles for you based on your preferences.</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-teal-500 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Lightning Fast Delivery</h3>
            <p>Get your box shipped every month with fast & reliable delivery.</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-500 to-blue-500 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition-transform">
            <div className="text-4xl mb-4">💯</div>
            <h3 className="text-xl font-semibold mb-2">Subscriber Satisfaction</h3>
            <p>Thousands of happy movie-lovers enjoying their favorite picks.</p>
          </div>
        </div>
      </div>

     
      <div className="text-center">
        <h2 className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">
          What Our Subscribers Say
        </h2>
        <p className="text-gray-500 mb-10 max-w-xl mx-auto">
          Real words from real users who love the SubscriptionBox experience.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition">
            <p className="text-gray-700 italic mb-4">
              “I’ve never missed a movie night since subscribing. Great selections and beautiful packaging!”
            </p>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?img=8" className="w-12 h-12 rounded-full" />
              <div>
                <h4 className="font-bold text-gray-800">Samantha Ray</h4>
                <span className="text-sm text-gray-500">Action Lover</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition">
            <p className="text-gray-700 italic mb-4">
              “Perfect for romantic nights at home. The boxes feel personalized and thoughtful.”
            </p>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?img=5" className="w-12 h-12 rounded-full" />
              <div>
                <h4 className="font-bold text-gray-800">Liam Hart</h4>
                <span className="text-sm text-gray-500">Rom-Com Enthusiast</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl transition">
            <p className="text-gray-700 italic mb-4">
              “My kids wait all month for their movie box. Great for family bonding time!”
            </p>
            <div className="flex items-center gap-3">
              <img src="https://i.pravatar.cc/100?img=15" className="w-12 h-12 rounded-full" />
              <div>
                <h4 className="font-bold text-gray-800">Ava Lee</h4>
                <span className="text-sm text-gray-500">Family Plan Subscriber</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    );
};

export default Extra;