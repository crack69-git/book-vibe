import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    const Links = <>
        <li>
            <NavLink
                to="/"
                className={({ isActive }) => `font-semibold mr-4 ${isActive ? 'text-green-500 border-2 border-green-600' : 'text-gray-700'}`}>Home</NavLink>
        </li>
        <li><NavLink to="/books" className={({ isActive }) => `font-semibold mr-4 ${isActive ? 'text-green-500 border-2 border-green-600' : 'text-gray-700'}`}>Books</NavLink></li>
        <li><NavLink to="/about" className={({ isActive }) => `font-semibold mr-4 ${isActive ? 'text-green-500 border-2 border-green-600' : 'text-gray-700'}`}>About</NavLink></li>
    </>
    return (
        <nav className=' bg-base-100 shadow-sm '>
            <div className=" navbar w-11/12 mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            {Links}
                        </ul>
                    </div>
                    <h2 className="text-xl font-bold">Book vibe</h2>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                        {Links}
                    </ul>
                </div>
                <div className="navbar-end ">
                    <button className="btn btn-success mr-4 text-white shadow-none">Sign in</button>
                    <button className="btn btn-accent text-white shadow-none">Sign up</button>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;