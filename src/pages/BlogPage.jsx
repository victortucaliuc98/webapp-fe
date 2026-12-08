import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { backendApi } from "../libs/vars"
import Loader from "../components/ui/loader";

import placeholder from "../assets/no-image.png"

export default function BlogPage(){
    const[posts, setPosts]  = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    //fetch posts
    useEffect(()=>{
        async function fetchPosts() {
            setIsLoading(true);
            //sim di delay 
            // await new Promise(res => setTimeout(res, 2000));

            const response = await fetch(`${backendApi}posts`);
            const data = await response.json();
            console.log(data);
            setPosts(data);
            setIsLoading(false)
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
                {isLoading && <Loader/>}
                <div className="row row-cols-2 g-4 mb-4">
                    {posts.map(post =>(

                    <div className="col" key ={post.id}>
                        <div className="card h-100">
                            <img width="150" src={post.image ? backendApi + post.image : placeholder} alt={post.title} />
                            <div className="card-body">
                                <h3 className="h5">{post.title}</h3>
                            </div>
                            <div className="card-footer">
                                <Link to ={`/blog/${post.id}`}>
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