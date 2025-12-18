import { NavLink } from "react-router-dom"

export default function NavBar() {
    const Links = [
        { path: "/", title: "Home" },
        { path: "/products", title: "Products" },
        // { path: "/productsdetails", title: "ProductsDetails" },
        { path: "/cart", title: "Cart" },
        // { path: "/checkout", title: "Checkout" },
        { path: "/login", title: "Login" },

    ]

    const activeStyle = { textDecoration: "none", color: "red" }
    const inActiveStyle = { textDecoration: "none", color: "white" }


    return (
        <div 
        className="text-white bg-black font-500 p-3 font-bold  "
            style={{
                display: "flex", flexDirection: "row",
                justifyContent: "space-around"
            }}>
            <div>
                MyCom
            </div>
            <div style={{ gap: "20px", display: "flex" }}>
                {Links.map(({ path, title }) => (

                    <NavLink
                        key={title}
                        to={path}
                        style={({ isActive }) => {
                            return isActive ? activeStyle : inActiveStyle

                        }}>
                        {title}
                    </NavLink>
                ))}
            </div>

        </div>
    )
}