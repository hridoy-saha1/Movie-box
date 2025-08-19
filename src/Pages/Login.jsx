import React, { useContext, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';
import { Helmet } from 'react-helmet-async';
import { Bounce, toast } from 'react-toastify';

const Login = () => {
  const { LogIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    LogIn(email, password)
      .then((result) => {
        const user = result.user;
        // Redirect to where the user came from or home
        navigate(location.state ? location.state : '/');
        toast.success('Log In Successful', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      })
      .catch((error) => {
        setError('Invalid email or password.');
        toast.warn('Invalid Email or Password', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "colored",
          transition: Bounce,
        });
      });
  };

  return (
    <>
      <Helmet>
        <title>LogIn</title>
      </Helmet>

      <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
          <h2 className="text-3xl font-bold text-center text-purple-700 mb-6">
            Login to SubscriptionBox
          </h2>

          <form onSubmit={handleLogin}>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your email"
              required
            />

            <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
            <input
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your password"
              required
            />

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <div className="mb-4 text-right">
              <Link
                to={`/forgot?email=${encodeURIComponent(email)}`}
                className="text-purple-600 text-sm hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-700 text-white py-2 rounded hover:bg-purple-800 transition"
            >
              Login
            </button>
          </form>

          <p className="text-center text-sm mt-6">Or</p>

          <button className="w-full flex items-center justify-center bg-blue-600 text-white py-2 rounded mt-3 hover:bg-blue-700 transition">
            <i className="fab fa-google mr-2"></i> Continue with Google
          </button>

          <div className="text-center mt-4">
            <p>
              Don’t have an account?{' '}
              <NavLink to="/register" className="text-purple-700 hover:underline">
                Register Now
              </NavLink>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
