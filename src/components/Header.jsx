import React from 'react';
import { NavLink } from 'react-router';

const Header = () => {
    return (
        <div>
            <ul>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/cats'}>Cats</NavLink>
                <NavLink to={'contact'}>Contact</NavLink>
            </ul>
        </div>
    );
};

export default Header;