import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { backendApi } from "../libs/vars"

export default function BlogPage(){
    const[posts, setPosts]  = useState([])

    //fetch posts
    useEffect(()=>{
        async function fetchPosts() {
            const response = await fetch(`${backendApi}posts`);
            const data = await response.json();
            console.log(data);
            setPosts(data);
            
        }
        fetchPosts()
    }, [])

    return (
        <section className="container">
            <h1>Blog Page</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Sequi harum, quo rem quos suscipit fuga incidunt veritatis ab facilis maxime id,
                veniam nam sapiente itaque voluptatum culpa? Alias, laudantium autem.</p>
                <p>lista dei post</p>

                <div className="row row-cols-2 g-4 mb-4">
                    {posts.map(post =>(

                    <div className="col" key ={post.id}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h3 className="h5">{post.title}</h3>
                            </div>
                            <div className="card-footer">
                                <Link to ="">
                                read more 
                                <ArrowRight size = {16}/>
                                </Link>
                            </div>
                        </div>
                    </div>
                    ))}
                </div>
        </section>
    )

}