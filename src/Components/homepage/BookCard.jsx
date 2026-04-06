import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const BookCard = ({ book }) => {
    return (
        <Link to={`/details/${book.bookId}`} className="card bg-base-100 w-full shadow-sm flex flex-col">
            <div className='w-11/12 mx-auto my-3 flex flex-col flex-grow'>
                <figure className='py-7 bg-gray-100 rounded-lg'>
                    <img
                        className='max-h-48'
                        src={book.image}
                        alt={book.bookName} />
                </figure>
                <div className='mt-5 flex flex-col flex-grow'>
                    <div>
                        {
                            book.tags.map((tag, index) => (
                                <div key={index} className="badge badge-soft badge-success mr-3">
                                    {tag}
                                </div>
                            ))
                        }
                    </div>
                    <div className='flex flex-col flex-grow'>
                        <h2 className='text-2xl font-bold mt-3'>{book.bookName}</h2>
                        <p>By : {book.publisher}</p>
                    </div>
                    <div className="divider my-2"></div>
                    <div className='flex justify-between'>
                        <p>{book.category}</p>
                        <div className='flex items-center gap-2'>
                            <p>{book.rating}</p>
                            <Star />

                        </div>
                    </div>

                </div>

            </div>


        </Link>
    );
};

export default BookCard;