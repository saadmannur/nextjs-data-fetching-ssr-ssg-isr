import ProductsCard from '@/components/ProductsCard';
import React from 'react';

const getProducts = async () => {
    const res = await fetch("http://localhost:5000/products",{next: {revalidate: 20}} );
    return res.json();                                           //{cache: "force-cache"}
}
const ProductsPage = async () => {

    const products = await getProducts()

    return (
        <div>
            <h2>Products: {products.length}</h2>
            <div className='grid grid-cols-3 gap-5 m-5'>
                {
                    products.map(product => <ProductsCard
                        key={product.id}
                        product={product}
                    ></ProductsCard>)
                }
            </div>
        </div>
    );
};

export default ProductsPage;