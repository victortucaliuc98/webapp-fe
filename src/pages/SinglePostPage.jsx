import { useEffect, useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { backendApi } from "../libs/vars"
import { useAuth0 } from "@auth0/auth0-react"
import Loader from "../components/ui/loader"
import { Pen } from "lucide-react"
import Alert from "../components/ui/alert"
import DeletePost from "../components/features/DeletePost"


export default function SinglePostPage() {
    const navigate = useNavigate()
    const { isAuthenticated } = useAuth0()
    const { id } = useParams()
    const [post, setPost] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    // prendi dati dall' API
    useEffect(() => {
      async function fetchPost() {
        setIsLoading(true)
        setError('')
        try {
          const response = await fetch(`${backendApi}posts/${id}`)
          if (!response.ok) {
            if (response.status === 404 || response.status === 400) {
              navigate('/404')
              return
            } else {
              throw new Error('Error fetching data, please try later')
            }
          }
          const data = await response.json()
          console.log(data)
          setPost(data)
        } catch (e) {
          console.log(e.message)
          setError(e.message)
        } finally {
          setIsLoading(false)
        }
      }
      fetchPost()
    }, [id, navigate])

    return (
      <section className="container">
        {isLoading && <Loader />}

        {error !== '' && <Alert type="danger">{error}</Alert>}
        
        {post !== null && (
          <>
            <h1>{post.title}</h1>
            <div className="d-flex gap-2 align-items-center">
              {post.category && (
                <span className="badge text-bg-info text-uppercase">
                  {post.category.name || post.category}
                </span>
              )}
              <Pen size={16} className="me-2" />
              {post.createdAt && (
                <span>{new Date(post.createdAt).toLocaleDateString('it-IT')}</span>
              )}
                {isAuthenticated && (
                  <Link to={`/update-post/${id}`} className="btn btn-info">
                    Edit post
                  </Link>
                )}
                {isAuthenticated && (
                  <DeletePost id={id} />
                )}
            </div>
            {post.image && (<img className="img-fluid mb-3 mt-3" src={backendApi + post.image} alt={post.title} />)}
            <p className="mt-3">{post.content}</p>
          </>
        )}
      </section>
    )
}
