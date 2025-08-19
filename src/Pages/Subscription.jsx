import React, { Suspense } from 'react';
import Movie from './Movie';

const Subscription = ({data}) => {
    return (
         <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-600">
        Explore Subscription Plans
      </h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        
       <Suspense fallback={<span className="loading loading-dots loading-xl" >Loading.........</span>} >
        {
            data.map((sub)=>(
                <Movie sub={sub} ></Movie>
            ))
        }
       </Suspense>
      </div>
    </section>
    );
};

export default Subscription;