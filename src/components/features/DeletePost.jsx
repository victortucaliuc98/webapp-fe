import { useNavigate } from "react-router-dom";
import { backendApi } from "../../libs/vars";
import { toast } from "react-toastify";

export default function DeletePost({id}) {
    const navigate = useNavigate()
   async function handleDelete(e){
        e.preventDefault();
        const hasAccepted = confirm('Are you sure you want delete the post?')
        if(!hasAccepted) return;

        console.log('the post', id, 'has been deleted');
        const response = await fetch(`${backendApi}posts/${id}`, {
            method: 'DELETE'
        })

        if(!response.ok){
            if(response.status === 404){
                toast.error('Post not found')
                return
            }
        }

        navigate('/blog')
        toast.success('Post deleted successfully')
    }

  return (
    <form onSubmit= {handleDelete}>
        <button className="btn btn-danger btn-sm">Delete Post</button>
    </form>
  )
}
