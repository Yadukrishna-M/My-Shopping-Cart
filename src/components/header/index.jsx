import { Link } from "react-router-dom"
import './shoppingcart.css';

export default function Header() {
    return <div>
        <nav className="flex items-centre justify-between h-20 max-w-6xl mx-auto">
            <Link to={"/"}>
                <div className="ml-5">
                    <h1 className="shopping-cart-title"  >
                        REACT SHOPPING CART
                    </h1>
                </div>
            </Link>
        <ul className="flex list-none items-center space-x-6 text-gray-800 font-semibold">
            <Link to={"/"}>
                <li className="cursor-pointer list-none">Home</li>
            </Link>

            <Link to={"/Cart"}>
                <li className="cursor-pointer">Cart</li>
            </Link>

            <Link to={"/Register"}>
                <li className="cursor-pointer">Regiser</li>
            </Link>
        </ul>
        </nav>
    </div>
}