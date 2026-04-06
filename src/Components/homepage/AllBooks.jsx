import React, { use } from 'react';
import BookCard from './BookCard';

const booksPromise = fetch('/booksData.json')
    .then(response => response.json())
const AllBooks = () => {
    const books = use(booksPromise);
    console.log(books);
    return (
        <div className='w-11/12 mx-auto'>
            <h2 className='text-3xl font-bold text-center my-10'>All Books</h2>
            <div className='grid grid-cols-3 gap-10'>
                {
                    books.map((book, index) => <BookCard key={index} book={book}></BookCard>
                    )
                }
            </div>
        </div>
    );
};

export default AllBooks;