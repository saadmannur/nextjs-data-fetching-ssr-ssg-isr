import Link from 'next/link';
import React from 'react';

const NavLinks = () => {
    const links = <>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/posts">Posts</Link></li>
        <li><Link href="/products">Products</Link></li>
        <li><Link href="/books">Books</Link></li>
    </>
    return links;
};

export default NavLinks;