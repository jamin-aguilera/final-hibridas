import { Outlet } from "react-router"
import Navbar from "./Navbar"
import Footer from "./Footer"

function Layout() {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />
            <Outlet />
            <Footer />
        </div>
        
    )
}

export default Layout
