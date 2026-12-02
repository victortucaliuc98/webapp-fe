import { useParams } from "react-router-dom"
import PostForm from "../components/features/PostForm"

export default function UpdatePostPage() {
  const { id } = useParams()

  return (
    <section className="container py-4">
      <h1>Update your post {id}</h1>
      <PostForm updateId={id} />
    </section>
  )
}
