import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { backendApi } from "../../libs/vars"
import Loader from "../ui/loader"

const defaultFields = {
  title: '',
  content: '',
  isPublic: false,
  categoryId: 0
}

export default function PostForm({
  initialData = defaultFields,
  postId,
  onSubmit,
  submitLabel
}) {
  const navigate = useNavigate()
  const [fields, setFields] = useState({
    title: initialData?.title || '',
    content: initialData?.content || '',
    isPublic: initialData?.isPublic || false,
    categoryId: initialData?.category?.id || initialData?.categoryId || 0
  })
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    async function loadFormData() {
      setIsLoading(true)
      try {
        const categoriesPromise = fetch(`${backendApi}categories`).then(async (res) => {
          if (!res.ok) throw new Error('Error fetching categories')
          return res.json()
        })

        const shouldFetchPost = postId && initialData === defaultFields
        const postPromise = shouldFetchPost
          ? fetch(`${backendApi}posts/${postId}`).then(async (res) => {
              if (!res.ok) {
                if (res.status === 404 || res.status === 400) {
                  navigate('/404')
                  return null
                }
                throw new Error('Error fetching post, please try later')
              }
              return res.json()
            })
          : Promise.resolve(null)

        const [categoriesData, postData] = await Promise.all([categoriesPromise, postPromise])
        setCategories(Array.isArray(categoriesData) ? categoriesData : [])

        if (postData) {
          setFields({
            title: postData.title || '',
            content: postData.content || '',
            isPublic: postData.isPublic || false,
            categoryId: postData.category?.id || postData.categoryId || 0
          })
        }
      } catch (err) {
        console.error('Error loading form data:', err)
        toast.error(err.message)
      } finally {
        setIsLoading(false)
      }
    }
    loadFormData()
  }, [postId, initialData, navigate])

  async function handleSubmit(e) {
    e.preventDefault()

    if (onSubmit) {
      await onSubmit(fields)
      return
    }

    try {
      const isEdit = Boolean(postId)
      const url = isEdit ? `${backendApi}posts/${postId}` : `${backendApi}posts`
      const response = await fetch(url, {
        method: isEdit ? 'PATCH' : 'POST',
        body: JSON.stringify(fields),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        const fallbackMessage = isEdit ? 'Error updating post' : 'Error creating post'
        throw new Error(errorData?.message || errorData?.error || `${fallbackMessage} (${response.status})`)
      }

      const data = await response.json()
      navigate(`/blog/${data.id ?? postId}`)
      toast.success(isEdit ? 'Post updated successfully' : 'Post created successfully')
    } catch (err) {
      console.error('Error saving post:', err)
      toast.error(err.message)
    }
  }

  return (
    <>
      {isLoading && <Loader />}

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

        <button type="submit" className="btn btn-info">
          {submitLabel ?? (postId ? 'Update post' : 'Create post')}
        </button>
      </form>
    </>
  )
}
