import { Link } from "react-router-dom"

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
    }
]
export default function AppHeader() {
  return (
    <header className="bg-info px-4 py-2 mb-4 d-flex justify-content-between">
        <Link to ="/">
        WebApp fe
        </Link>
        <ul className="list-unstyled mb-0 gap-2">
            {navLinks.map((item)=>(

            <li key={item.label}>
            <Link to ={item.path}>{item.label}</Link>
            </li> 
        ))}

        </ul>
        
    </header>
  )
}
