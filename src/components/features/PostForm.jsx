import { useEffect, useState } from "react"
import { backendApi } from "../../libs/vars"
import Loader from "../ui/loader"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { useAuth0 } from "@auth0/auth0-react"
import isLoading from "../ui/loader"

export default function PostForm({updateId}) {
      const navigate = useNavigate();
      const { isAuthenticated } = useAuth0();
    const [fields, setFields] = useState({
      title: '',
      content: '',
      isPublic: false,
      categoryId: 0,
      image: null
    })
    const [categories, setCategories] = useState([])
    const [actualImage, setActualImage] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
  
    useEffect(() => {
      async function fetchData() {
        setIsLoading(true)

        const response = await fetch(`${backendApi}categories`)
        const data = await response.json()
        setCategories(data)
        if(updateId) {
            const response = await fetch(`${backendApi}posts/${updateId}`)
            const postData = await response.json()
            setFields({
              title: postData.title,
              content: postData.content,
              isPublic: postData.isPublic,
              categoryId: postData.category.id
            })

            setActualImage(postData.image)
        }else{

          setFields((actual) => ({ ...actual, categoryId: data[0].id}))
        }

        setIsLoading(false)
        }
      
      fetchData()
    }, [updateId])

    useEffect(() => {
      if (!isLoading && !isAuthenticated) {
        navigate('/404')
      }
    }
, [isLoading, isAuthenticated, navigate])

      async function handleSubmit(e){
        e.preventDefault();
        const callURL = updateId 
        ? `${backendApi}posts/${updateId}` 
        : `${backendApi}posts`;
        const method = updateId ? 'PATCH' : 'POST';

        const formData = new FormData();

        for (const key in fields){

          if(fields[key] !== null) {

            formData.append(key, fields[key]);
          }
        }
        
        const response = await fetch(callURL, {
          method: method,
          body: formData,
         
        });
        const data = await response.json();
        navigate(`/blog/${data.id}`);
    
  }


  if(isLoading){
    return <Loader/>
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
        <div className="mb-4">
          <label htmlFor="image" className="form-label">
            post image
          </label>
          <div className="d-flex gap-2 align-items-center mb-2">

          {updateId && actualImage && <img src={backendApi + actualImage} alt="Post" className="img-fluid mb-2" width="150" />}
          <br />
          </div>
          <input
            type="file"
            id="image"
            className="form-control"
            accept="image/*"
            onChange={(e) => setFields((actual) => ({ ...actual, image: e.target.files[0] }))}
          />
        
        </div>
        <button type="submit" className="btn btn-info">{updateId ? 'Update' : 'Create'} post</button>
      </form>
  ) 
}