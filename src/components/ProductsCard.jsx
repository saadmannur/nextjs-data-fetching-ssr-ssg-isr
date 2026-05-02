import React from 'react';

const ProductsCard = ({product}) => {
    const { name, category, price, rating } = product
    return (
        <div className="card w-96 bg-base-300 card-md shadow-sm">
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>${price}</p>
                <p>{rating}</p>
                <p>{category}</p>
                <div className="justify-end card-actions">
                    <button className="btn btn-primary">Buy Now</button>
                </div>
            </div>
        </div>
    );
};

export default ProductsCard;