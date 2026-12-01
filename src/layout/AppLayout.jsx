import { Outlet } from "react-router-dom";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import { ToastContainer } from "react-toastify";


export default function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100 flex-grow-1  ">
        
        <AppHeader/>

        <main className ="flex-grow-1">
            <Outlet/>
        </main>

        <ToastContainer position="bottom-right" theme="dark"/>

        <AppFooter />

    </div>

  );
}