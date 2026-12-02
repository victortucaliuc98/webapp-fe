import { useEffect, useState } from "react"
import { backendApi } from "../../libs/vars"
import Loader from "../ui/loader"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

export default function PostForm(updateId) {
      const navigate = useNavigate();
    const [fields, setFields] = useState({
      title: '',
      content: '',
      isPublic: false,
      categoryId: 0
    })
    const [categories, setCategories] = useState([])
    const [isLoading, setIsLoading] = useState(false)
  
    useEffect(() => {
      async function fetchData() {
        setIsLoading(true)

        const response = await fetch(`${backendApi}categories`)
        const data = await response.json()
        setCategories(data)
        if(updateId) {
            const response = await fetch(`${backendApi}posts/${updateId.updateId}`)
            const postData = await response.json()
            setFields({
              title: postData.title,
              content: postData.content,
              isPublic: postData.isPublic,
              categoryId: postData.category.id
            })
        }else{

          setFields((actual) => ({ ...actual, categoryId: data[0].id}))
        }

        setIsLoading(false)
        }
      
      fetchData()
    }, [updateId])

      async function handleSubmit(e){
    e.preventDefault();
        const callURL = updateId ? `${backendApi}posts/${updateId.updateId}` : `${backendApi}posts`;
        const method = updateId ? 'PATCH' : 'POST';
    console.log(fields);

    try {
      const response = await fetch(callURL, {
          method,
          body: JSON.stringify(fields),
          headers : {
              'Content-Type': 'application/json'
          }
      })

      if (!response.ok) {
        throw new Error('Error creating post')
      }

      const data = await response.json()
      navigate(`/blog/${data.id}`)
      toast.success('Post created successfully')
    } catch (err) {
      console.error('Error creating post:', err)
    }
  }
  return(
          <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Post title
          </label>
          <input
            id="title"
            type="text"
            className="form-control"
            value={fields.title}
            onChange={(e) => setFields((actual) => ({ ...actual, title: e.target.value }))}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="content" className="form-label">
            Content
          </label>
          <textarea
            id="content"
            className="form-control"
            rows={6}
            value={fields.content}
            onChange={(e) => setFields((actual) => ({ ...actual, content: e.target.value }))}
          />
        </div>

        <div className="mb-3">
          <div className="form-check">
            <input
              type="checkbox"
              id="public"
              className="form-check-input"
              checked={fields.isPublic}
              onChange={(e) => setFields((actual) => ({ ...actual, isPublic: e.target.checked }))}
            />
            <label htmlFor="public" className="form-check-label">
              Make this post public
            </label>
          </div>
        </div>

        <div className="mb-3">
          <label htmlFor="category" className="form-label">
            Post category
          </label>
          <select
            id="category"
            className="form-select"
            value={fields.categoryId}
            onChange={(e) => setFields((actual) => ({ ...actual, categoryId: Number(e.target.value) }))}
          >
            <option value={0} disabled>Select a category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit" className="btn btn-info">Create post</button>
      </form>
  ) 
}