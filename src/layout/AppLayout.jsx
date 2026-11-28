import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div>
        
        <AppHeader/>
        <main className ="flex-grow-1">
            <Outlet/>
        </main>
        <footer>app Footer</footer>;

    </div>

  )
}
