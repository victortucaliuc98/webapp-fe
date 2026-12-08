import { Link, NavLink } from "react-router-dom"
import { useAuth0 } from "@auth0/auth0-react";
const navLinks =[
    {
    label: 'Home',
    path:'/',
    auth: false
    },
    {
    label: 'About',
    path:'/about',
    auth: false
    },
    {
    label: 'Blog',
    path:'/blog',
    auth: false
    },
    {
    label: 'New Post',
    path:'/new-post',
    auth: true
    },
]
export default function AppHeader() {
   const { isAuthenticated, logout } = useAuth0();
  return (
    <header className="bg-info px-4 py-2 mb-4 d-flex justify-content-between">
        <Link className="text-dark h5 mb-0" to ="/">
        WebApp fe
        </Link>
        <ul className="list-unstyled mb-0 gap-2 d-flex gap-3">
            {navLinks.map((item)=> (!item.auth ||isAuthenticated) && (

            <li key={item.label}>
            <NavLink
            //  className="text-dark" to ={item.path}
            className={({ isActive})=> 
            `text-dark ${isActive ? 'fw-bold' :''} `} 
            to={item.path}
            >
                {item.label}
            </NavLink>
            </li> 
            
        ))}
        {isAuthenticated &&(

        <li>
            <button className="btn btn-outline-dark" onClick={logout}>
                Logout
            </button>
        </li>
        )

        }
        </ul>
        
    </header>
  )
}
