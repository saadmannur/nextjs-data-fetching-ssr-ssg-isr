import Link from 'next/link';
import React from 'react';

const BookCard = ({ book }) => {
    const { title, author, price, id } = book;
    return (
        <div className="card w-96 bg-base-200 card-md shadow-sm">
            <div className="card-body">
                <h2 className="card-title">{title}</h2>
                <p>{author}</p>
                <h3>Price: ${price}</h3>
                <div className="justify-end card-actions">
                    <Link href={`/books/${id}`}>
                        <button className="btn btn-primary">Details</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookCard;