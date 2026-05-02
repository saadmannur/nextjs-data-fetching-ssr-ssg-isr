import React from 'react';

export const generateStaticParams = async () => {
    const res = await fetch("http://localhost:5000/books");
    const books = await res.json();
    return books.slice(0,2).map(book => ({bookId: book.id}))
}

const BookDetailsPage = async ({ params }) => {
    const { bookId } = await params;

    const res = await fetch(`http://localhost:5000/books/${bookId}`);
    const book = await res.json();
    // console.log(book);
    const { title, price, author, stock, rating, } = book;

    return (
        <div className='flex justify-center items-center border border-gray-400 m-10 p-10'>
            <div>
                <h2>Books Details page: {bookId}</h2>
                <h2>Name: {title}</h2>
                <h2>Price: {price}</h2>
                <p>Author: {author}</p>
                <p>Stock: {stock}</p>
                <p>Rating: {rating}</p>
            </div>
        </div>
    );
};

export default BookDetailsPage;