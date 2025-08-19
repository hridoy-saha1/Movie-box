import React from 'react';
import { Link, NavLink } from 'react-router';

const Movie = ({sub}) => {
    const {thumbnail,name,price,id,category,frequency,description}=sub;
    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition">
          <img
            src={thumbnail}
            alt="Action Box"
            className="w-full  h-60 object-cover rounded-t-lg"
          />
          <div className="p-4">
            <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
            <p className="text-sm text-gray-500">Category: {category}</p>
           <p className="text-sm text-gray-600 mt-2 line-clamp-2">{description}</p>
            <div className="flex justify-between items-center mt-4">
              <span className="text-blue-600 font-bold">{price}</span>
              <span className="text-sm text-gray-500">{frequency}</span>
            </div>
            <Link to={`/details/${id}`} ><button className="btn btn-primary mt-4 w-full">View More</button></Link>
            
          </div>
        </div>
    );
};

export default Movie;