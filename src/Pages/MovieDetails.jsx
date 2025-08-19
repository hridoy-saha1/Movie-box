import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLoaderData, useParams } from 'react-router';

const MovieDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();

  const movie = data.find((movie) => movie.id === parseInt(id));
  const { thumbnail, name, price, category, frequency, description } = movie;

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  const handleSubmitReview = (e) => {
    e.preventDefault();
    setError('');

    const ratingValue = parseInt(rating);

    

    const newReview = {
      rating: ratingValue,
      comment,
      date: new Date().toLocaleDateString(),
    };

    setReviews([newReview, ...reviews]); // Add new review at top
    setRating('');
    setComment('');
  };

  return (
    <>  
     <Helmet>
        <title>MovieDetails</title>
       </Helmet>


       <section className="max-w-5xl mx-auto px-4 py-12">
    
      <div className="bg-white shadow-xl rounded-lg overflow-hidden md:flex">
        <img
          src={thumbnail}
          alt={name}
          className="w-full md:w-1/2 h-64 md:h-auto object-cover"
        />
        <div className="p-6 md:w-1/2 space-y-4">
          <h2 className="text-3xl font-bold text-blue-600">{name}</h2>
          <p className="text-gray-600">{description}</p>
          <p><span className="font-semibold">Category:</span> {category}</p>
          <p><span className="font-semibold">Price:</span> {price}</p>
          <p><span className="font-semibold">Frequency:</span> {frequency}</p>
          <ul className="list-disc pl-5 text-sm text-gray-500">
            <li>2 Blu-ray DVDs</li>
            <li>Digital Codes</li>
            <li>Exclusive Poster</li>
          </ul>
        </div>
      </div>

      
      <div className="mt-10">
        <h3 className="text-2xl font-bold text-purple-600 mb-4">Leave a Review</h3>
        <form
          onSubmit={handleSubmitReview}
          className="bg-gray-100 p-6 rounded-lg space-y-4 shadow-md"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-1">Rating (1-5)</label>
            <input
              type="number"
              name="rating"
              min="1"
              max="5"
              required
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="input input-bordered w-full max-w-md"
              placeholder="Enter rating"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Comment</label>
            <textarea
              name="comment"
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="textarea textarea-bordered w-full max-w-md"
              placeholder="Write your review"
            ></textarea>
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button type="submit" className="btn btn-primary">Submit Review</button>
        </form>
      </div>

      
      <div className="mt-10">
        <h3 className="text-2xl font-bold text-blue-600 mb-4">Recent Reviews</h3>
        {reviews.length === 0 ? (
          <p className="text-gray-500">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((rev, index) => (
              <div key={index} className="bg-white shadow rounded p-4 border">
                <p className="text-sm text-gray-700 italic">"{rev.comment}"</p>
                <div className="mt-2 text-sm text-gray-500">
                  Rating: {rev.rating} ⭐ | {rev.date}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
       
       
       </>
    
  );
};

export default MovieDetails;
