import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import logo from "../../assets/logo.png";
import { AuthContext } from '../../Provider/AuthProvider';
import { Bounce, toast } from 'react-toastify';
import { FaUserCircle } from "react-icons/fa";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success('Log Out Successful', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce
        });
      })
      .catch((error) => {
        console.error("Logout Error:", error);
      });
  };

  return (
    <div className="bg-white shadow-md sticky top-0 z-50">
      <div className="navbar max-w-7xl mx-auto px-4 py-2">
        <div className="flex-1 flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover" />
            <span className="text-2xl font-bold text-blue-600">SubscriptionBox</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <NavLink
            className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-500 font-medium"}
            to="/"
          >
            Home
          </NavLink>

          <NavLink
            className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-500 font-medium"}
            to="/myProfile"
          >
            My Profile
          </NavLink>

          <NavLink
            className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : "text-gray-700 hover:text-blue-500 font-medium"}
            to="/more"
          >
            Terms & Conditions
          </NavLink>

          {
            user?(
              <img className="w-10 h-10 rounded-full object-cover" src={user.photoURL} alt="" />

            ):(<FaUserCircle />)
          }

          {
            user ? (
              <button onClick={handleLogout} className="btn btn-primary btn-sm">Logout</button>
            ) : (
              <Link className="btn btn-primary btn-sm" to="/login">Login</Link>
            )
          }
          
        </div>

        <div className="dropdown dropdown-end md:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            ☰
          </label>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/myProfile">My Profile</Link></li>
            <li><Link to="/more">Terms & Conditions</Link></li>
            {
              user ? (
                <li><button onClick={handleLogout}>Logout</button></li>
              ) : (
                <li><Link to="/login">Login</Link></li>
              )
            }
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
