import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';

const auth = getAuth();

const Forgate = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const emailParam = params.get('email');
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [location]);

  const handleReset = (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    sendPasswordResetEmail(auth, email)
      .then(() => {
        setMessage('Password reset email sent successfully!');
        setTimeout(() => {
          window.location.href = 'https://mail.google.com/mail/u/0/#inbox';
        }, 1500);
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form
        onSubmit={handleReset}
        className="bg-white rounded-lg shadow-md p-8 w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center text-indigo-700 mb-6">
          Forgot Password
        </h2>

        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email Address
        </label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {message && <p className="text-green-600 text-sm mb-2">{message}</p>}
        {error && <p className="text-red-600 text-sm mb-2">{error}</p>}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default Forgate;
