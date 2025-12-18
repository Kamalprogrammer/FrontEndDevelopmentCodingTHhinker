const Navbar = () => {
    return (

        <>

            <div className="flex justify-between h-2 w-full align-middle p-3 font-bold text-xl ">
                <div className="logo">
                    <span>Kamal TOdos</span>
                </div>
                <div className="menuBa  font-normal  ">

                    <ul className="style-none flex gap-10"> <li>Home</li>
                        <li>About</li>
                        <li>Contact</li>
                        <li>Bio</li>

                    </ul>
                </div>
            </div>

        </>
    )
}

export default Navbar