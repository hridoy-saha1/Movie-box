import React from 'react';
import logo from "../../assets/logo.png"

const Footer = () => {
    return (
            <footer className="bg-gradient-to-r from-blue-600  to-gray-600 text-black mt-10">
            <div className="footer max-w-7xl flex flex-wrap justify-around mx-auto p-10 text-white">
                <div className="mb-4">
                    <img src={logo} alt="Logo" className="w-14 h-14 rounded-full mb-2" />
                    <p className="text-2xl font-extrabold text-yellow-300">SubscriptionBox</p>
                    <p className="text-sm text-yellow-100">Delivering curated experiences monthly.</p>
                </div>

                <div className="mb-4">
                    <span className="footer-title text-lg font-semibold text-yellow-300">Links</span>
                    <a href="/" className="link link-hover text-yellow-100">Home</a>
                    <a href="/profile" className="link link-hover text-yellow-100">My Profile</a>
                    <a href="/login" className="link link-hover text-yellow-100">Login</a>
                </div>

                <div className="mb-4">
                    <span className="footer-title text-lg font-semibold text-yellow-300">Legal</span>
                    <a href="#" className="link link-hover text-yellow-100">Terms & Conditions</a>
                    <a href="#" className="link link-hover text-yellow-100">Privacy Policy</a>
                </div>

                <div className="mb-4">
                    <span className="footer-title text-lg font-semibold text-yellow-300">Follow Us</span>
                    <div className="flex gap-4 mt-2">
                        <a href="#" className="text-2xl text-yellow-100"><i className="fab fa-facebook"></i></a>
                        <a href="#" className="text-2xl text-yellow-100"><i className="fab fa-twitter"></i></a>
                        <a href="#" className="text-2xl text-yellow-100"><i className="fab fa-instagram"></i></a>
                    </div>
                </div>
            </div>

            <div className="text-center py-4 text-sm bg-purple-700 text-yellow-100">
                © {new Date().getFullYear()} SubscriptionBox. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;