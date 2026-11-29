import { useEffect } from "react"
import { useState } from "react"

export default function BlogPage(){
    const[posts, setPostst]  = useState([])

    //fetch posts
    useEffect(()=>{
        async function fetchPosts() {
            const response = await fetch('http://localhost:3000/posts');
            const data = await response.json();
            console.log(data);
            
        }
        fetchPosts()
    }, [])

    return (
        <section className="container">
            <h1>Blog Page</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Sequi harum, quo rem quos suscipit fuga incidunt veritatis ab facilis maxime id,
                veniam nam sapiente itaque voluptatum culpa? Alias, laudantium autem.</p>
        </section>
    )

}