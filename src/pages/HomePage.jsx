import { Link } from "react-router-dom";

export default function HomePage(){
    return (
        <section className="container">
            <h1>Welcome Home</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Sequi harum, quo rem quos suscipit fuga incidunt veritatis ab 
                facilis maxime id, veniam nam sapiente itaque voluptatum culpa? 
                Alias, laudantium autem.</p>
                <Link to={"/blog"}>Visit our Blog</Link>
        </section>
    )

}