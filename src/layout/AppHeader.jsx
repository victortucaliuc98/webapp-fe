import { Link, NavLink } from "react-router-dom"

const navLinks =[
    {
    label: 'Home',
    path:'/'
    },
    {
    label: 'About',
    path:'/about'
    },
    {
    label: 'Blog',
    path:'/blog'
    },
    {
    label: 'New Post',
    path:'/new-post'
    },
]
export default function AppHeader() {
  return (
    <header className="bg-info px-4 py-2 mb-4 d-flex justify-content-between">
        <Link className="text-dark h5 mb-0" to ="/">
        WebApp fe
        </Link>
        <ul className="list-unstyled mb-0 gap-2 d-flex gap-3">
            {navLinks.map((item)=>(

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

        </ul>
        
    </header>
  )
}
