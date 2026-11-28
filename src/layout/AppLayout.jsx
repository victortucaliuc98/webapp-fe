import { Outlet } from "react-router-dom";

export default function AppLayout() {
  return (
    <div>
        <header>App Header</header>;
        <main>
            <Outlet/>
        </main>
        <footer>app Footer</footer>;

    </div>

  )
}
