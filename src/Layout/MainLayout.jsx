import React from 'react';
import { Outlet } from 'react-router-dom';
import Nabar from '../Components/Shared/NavBar';
const MainLayout = () => {
    return (
        <div>
            <Nabar></Nabar>
            <Outlet />
        </div>
    );
};

export default MainLayout;