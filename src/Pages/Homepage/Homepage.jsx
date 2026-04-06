import React from 'react';
import Banner from '../../Components/homepage/banner';
import AllBooks from '../../Components/homepage/AllBooks';
const Homepage = () => {
    return (
        <div className='w-11/12 mx-auto mt-10'>
            <Banner />
            <AllBooks />
        </div>
    );
};

export default Homepage;