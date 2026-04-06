import React from 'react';
import Hero from '../../assets/hero_img.jpg';
const banner = () => {
    return (
        <div className=" bg-base-200">
            <div className='w-11/12 mx-auto'>
                <div className=" py-20 flex justify-between max-lg:flex-col-reverse items-center">

                    <div>
                        <h1 className="text-5xl font-bold mb-8">Books to freshen up<br></br> your bookshelf</h1>
                        <button className="btn btn-success">View the list</button>
                    </div>
                    <div>
                        <img
                            src={Hero}
                            className="rounded-lg shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default banner;