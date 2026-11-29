import { useEffect } from "react"
import { useState } from "react"
import { useParams } from "react-router-dom"
import { backendApi } from "../libs/vars"
import Loader from "../components/ui/loader"

export default function SinglePostPage() {
    const {id} = useParams()
    const {post, setPost}= useState(null)
    const [isLoading, setIsLoading] = useState(false);

    //prendi dati dall' API
    // fetch()
    useEffect( ()=>{

      async function fetchPost(){
        setIsLoading(true)
         const response = await fetch(`${backendApi}posts/${id}`)
         const data = await response.json()
        console.log(data);
        setIsLoading(false)
      }
      fetchPost()
    }, [id])


  return (
    <section className="container">
        <h1>
           Post Title {id}
        </h1>
        {isLoading && <Loader/>}
    </section>
  )
}
