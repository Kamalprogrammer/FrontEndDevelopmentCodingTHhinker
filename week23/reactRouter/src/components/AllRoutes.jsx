import { Route, Routes } from "react-router-dom"
import Home from "../Pages/Home"
import About from "../Pages/About"
import Contact from "../Pages/Contact"
import User from "../Pages/User"
import Login from "../Pages/Login"
import SingleUserPage from "../Pages/SingleUserPage"
import NotFound from "../Pages/NotFound"
import PrivateRoute from "../Pages/PrivateRoute"
export default function AllRoutes() {
    return <div>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={

                <PrivateRoute>
                    <About />
                </PrivateRoute>

            } />
            <Route path="/contact" element={<Contact />} />
            <Route path="/user" element={
                <PrivateRoute>
                    <User />
                </PrivateRoute>} />
            <Route path="/login" element={<Login />} />
            {/* here we are declaring params it will find it uniwuly  */}

            {/* users/${val.user_id} */}
            <Route path="/users/:user_id" element={<SingleUserPage />} />
            {/* here we are diclaring it becaus it will check all the rest imteam before  */}
            <Route path="/*" element={<NotFound />} />
        </Routes>
    </div>

}