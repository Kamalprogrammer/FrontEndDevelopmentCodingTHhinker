import { Link, NavLink } from "react-router-dom";
import styles from "./Nav.module.css";
export const NavBar = () => {

    // we can create an object to store Path and Title
    const Links = [
        { path: "/", title: "Home" },
        { path: "/about", title: "About" },
        { path: "/contact", title: "Contact" },
        { path: "/Login", title: "Login" },
        { path: "/user", title: "User" },
    ]

    const activeStyle = { textDecoration: "none", color: "red" };
    const InactiveStyle = { textDecoration: "none", color: "black" };

    return (

        <div className="bg-white flex justify-around" >

            <div>
                <h3 className="font-bold  hover:bg-blue-400 hover:p-5 rounded-sm">Ecom.Com</h3></div>
            <div className="flex justify-end gap-3 font-bold " >

                {/* methode 3 */}
                {/* when we need to apply that wat is active  */}
                {Links.map(({ path, title }) => (
                    <NavLink
                        key={title}
                        to={path}
                        style={({ isActive }) => {
                            return isActive ? activeStyle : InactiveStyle
                        }}>

                        <div >{title}</div>
                    </NavLink>
                ))}
                {/* Methode 1: In this we can not add thousands of pages with this methode  */}
                {/* <a href="/">Home</a>
        <a href="/about">About</a> */}

                {/* this is default for adding new page but is reload when we mode to the page  */}

                {/* <Link to={"/"}>Home</Link>
            <Link to={"/about"}>About</Link>
            <Link to={"/contact"}>Contact</Link>
            <Link to={"/login"}>Login</Link>
            <Link to={"/user"}>User</Link> */}
            </div>

        </div>
    )
}