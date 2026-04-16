import { useState } from "react";
import { NavLink } from 'react-router-dom';
import '../styles/Navigation.css'

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navClickToggler = (e) => {
        e.stopPropagation()
        setIsOpen(!isOpen)
    }

    return (
        <div className={`navbar ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
                <ul>
                    <li>
                        <NavLink
                            to="/add-wine"
                            className={({ isActive }) => isActive ? 'active' : ''}
                            onClick={(e) => navClickToggler(e)}
                        >
                            Add wine
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/reviews"
                            className={({ isActive }) => isActive ? 'active' : ''}
                            onClick={(e) => navClickToggler(e)}
                        >
                            Reviews
                        </NavLink>
                    </li>
                    <li>
                        <NavLink
                            to="/add-author"
                            className={({ isActive }) => isActive ? 'active' : ''}
                            onClick={(e) => navClickToggler(e)}
                        >
                            Add author
                        </NavLink>
                    </li>
                    <li>
                        <a className="close-btn">Close</a>
                    </li>
                </ul>
            ) : (
                <div>☰ Menu</div>
            )}
        </div>
    );
}