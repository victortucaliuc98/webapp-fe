import { Frown } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="text-center container ">
        <Frown size={100}/>
        <h1 className="my-3">
        404 - Page not found
        </h1>
        <p>Are you sure what are you looking for is on this site?</p>
        <Link className="btn btn-info" to ="/">Back to home</Link>
        </section>
  );
}
