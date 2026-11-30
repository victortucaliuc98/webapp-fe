import { useState } from "react"

export default function NewPostPage() {
const [fields  , setFields] = useState({
    title :'',
     content :'',
      isPublic : false,
       categoryId: 0
})

  return (
    <section className="container">
      <h1>New Post</h1>

      <form>


      </form>
    </section>
  )
}
