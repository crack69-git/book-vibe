import React, { use, useState } from 'react';
import { useParams } from 'react-router';
const booksPromise = fetch('/booksData.json')
    .then(response => response.json())
const Details = () => {
    const books = use(booksPromise);
    const params = useParams();
    const expectedBook = books.find(book => book.bookId == params.id);
    const [isRead, setIsRead] = useState([]);


    const handleMarkAsRead = (expectedBook) => {
        const isExist = isRead.find(book => book.bookId === expectedBook.bookId);
        console.log(isRead);
        if (isExist) {
            alert("You have already marked this book as read.");
            return;
        }
        else {
            setIsRead([...isRead, expectedBook]);
        }
    }
    return (
        <div className='w-11/12 mx-auto my-10 pb-4'>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 bg-base-100 shadow-sm">
                <figure className='bg-gray-200 flex items-center justify-center w-full rounded-lg'>
                    <img
                        className='h-1/2 w-auto'
                        src={expectedBook.image}
                        alt={expectedBook.bookName} />
                </figure>
                <div className='w-11/12'>
                    <h2 className="card-title text-4xl font-bold">{expectedBook.bookName}</h2>
                    <p>By: {expectedBook.publisher}</p>
                    <div className="divider"></div>
                    <p>{expectedBook.category}</p>
                    <div className="divider"></div>
                    <p><span className='font-bold'>Review: </span>{expectedBook.review}</p>
                    <div className='flex items-center gap-2 mt-5'>
                        <p>Tags: </p>
                        <div>
                            {
                                expectedBook.tags.map((tag, index) => (
                                    <div key={index} className="badge badge-soft badge-success mr-3">
                                        {tag}
                                    </div>
                                ))
                            }
                        </div>

                    </div>
                    <div className="divider"></div>
                    <div className='flex gap-15 mb-10'>
                        <div className=''>
                            <p>Number of pages</p>
                            <p>Publishers</p>
                            <p>Year of Publication</p>
                            <p>Rating</p>
                        </div>
                        <div className=''>
                            <p>{expectedBook.totalPages}</p>
                            <p>{expectedBook.publisher}</p>
                            <p>{expectedBook.yearOfPublishing}</p>
                            <p>{expectedBook.rating}</p>
                        </div>

                    </div>
                    <div className='mb-5'>
                        <button className="btn border-2 mr-3" onClick={() => handleMarkAsRead(expectedBook)}>Mark As Read</button>
                        <button className="btn btn-active btn-info text-white">Add To Wishlist</button>
                    </div>

                </div>
            </div>
        </div>

    );
};

export default Details;