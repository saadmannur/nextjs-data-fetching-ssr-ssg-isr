import React from 'react';

const getPosts = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    
    if(!res.ok){
        throw new Error("Failed to fetch data")
    }

    const data = await res.json();
    return data
}

// const getPosts = async() => {
//     try{
//         const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//         const data = await res.json();
//         return data
//     }
//     catch(err){
//         throw new Error("Failed to fetch data")
//     }
// }

// const getPosts = async () => {
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data = await res.json();      
//     return data;                         //way to fetch data
// }

const PostsPage = async () => {

    // const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    // const posts = await res.json();    // another way to fetch data

    const posts = await getPosts()

    console.log(posts);
    return (
        <div className='bg-base-300 flex justify-center max-h-full'>
            <main className='bg-white max-w-5xl w-full p-5'>
                <h2>posts: {posts.length}</h2>
            </main>
        </div>
    );
};

export default PostsPage;