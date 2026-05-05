import {Link} from "react-router";

const Navbar = () => {
    return (
        <nav className="navbar">
            <a href="https://hiremate-tau.vercel.app/">
                <p className="text-2xl font-bold text-gradient">HireMate.AI</p>
            </a>
            <Link to="/upload" className="primary-button w-fit">
                Upload Resume
            </Link>
        </nav>
    )
}
export default Navbar
