import { Link } from "react-router"
import { FcHome, FcMenu } from "react-icons/fc"
function SideBar() {
    const navLinks = [
        {
            name: 'Home',
            to: '/',
            icon: <FcHome size={30} />
        },
        {
            name: 'Menu',
            to: '/menu',
            icon: <FcMenu size={30} />
        },

    ]
    return (
        <nav className='w-2/10 bg-rose-200 p-6'>
            <article className="h-3/20 flex justify-center items-center text-4xl">Cafe-☕</article>
            <div className="flex flex-col gap-4 ">
                {navLinks.map((link) => {
                    return (
                        <Link className="bg-rose-300 p-2 rounded-2xl hover:bg-rose-600 hover:text-white outline-none flex justify-between items-center" to={link.to}>
                            <h1>{link.name}</h1>
                            <h1>{link.icon}</h1>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
export default SideBar