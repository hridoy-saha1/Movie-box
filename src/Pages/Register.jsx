import React, { useContext, useState, } from 'react';

import { AuthContext } from '../Provider/AuthProvider';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Helmet } from 'react-helmet-async';
import { toast } from 'react-toastify';

const Register = () => {
  const { createUser, setUser,updateUser } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); 

  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;

   
    if (password.length < 6) {
        toast.warn("Wrong Condition")
      setError("Password must be at least 6 characters long.");
    } else if (!/[A-Z]/.test(password)) {
        toast.warn("Wrong Condition")
      setError("Password must contain at least one uppercase letter.");
    } else if (!/[a-z]/.test(password)) {
        toast.warn("Wrong Condition")
      setError("Password must contain at least one lowercase letter.");
    } else {
      setError("");
      createUser(email, password)
        .then((userCredential) => {
          const user = userCredential.user;
          updateUser({displayName:name,photoURL:photo}).then(() => {
            setUser({...user,displayName:name,photoURL:photo});
        
              }).catch((error) => {

          
          });
          
          form.reset();
        })
        .catch((error) => {
          setError(error.message);
          

        });
    }
  };

  return (

    <>

    <Helmet><title>Register</title></Helmet>
    
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleRegister}
        className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full"
      >
        <h2 className="text-3xl font-bold text-center text-green-700 mb-6">
          Create Your Account
        </h2>

        <input
          required
          type="text"
          name="name"
          placeholder="Name"
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          required
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          required
          type="text"
          name="photo"
          placeholder="Photo URL"
          className="w-full p-3 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
        />

      
        <div className="relative mb-1">
          <input
            required
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            className="w-full p-3 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer text-gray-600"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        
        {error && <p className="text-red-600 text-sm mb-3">{error}</p>}

        <input
          className="w-full bg-green-700 text-white py-2 rounded mb-3 hover:bg-green-800"
          type="submit"
          value="Register"
        />

        <p className="text-center text-sm mb-3">Or</p>
        <button className="w-full flex items-center justify-center bg-blue-600 text-white py-2 rounded mb-3 hover:bg-blue-700">
          <i className="fab fa-google mr-2"></i> Continue with Google
        </button>

        <div className="text-center">
          <p>
            Already have an account?{" "}
            <a href="/login" className="text-green-700 hover:underline">
              Login Now
            </a>
          </p>
        </div>
      </form>
    </div>
    </>
    
  );
};

export default Register;
