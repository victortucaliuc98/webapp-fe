import { Link } from "react-router-dom";
import Alert from '../components/ui/alert'
import { useAuth0 } from "@auth0/auth0-react";


export default function HomePage(){
    const { isAuthenticated } = useAuth0();
    return (
        <section className="container">
          {isAuthenticated && <Alert>You are logged in!</Alert>}    
            <h1>Welcome Home</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Sequi harum, quo rem quos suscipit fuga incidunt veritatis ab 
                facilis maxime id, veniam nam sapiente itaque voluptatum culpa? 
                Alias, laudantium autem.</p>
                <Link to={"/blog"}>Visit our Blog</Link>
        </section>
    )

}