import React from 'react';
import Header from './Header';
import { Outlet } from 'react-router';

const Main = () => {

    // const fetchPromise = fetch('http://localhost:3423/cats').then(res => res.json())
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
        </div>
    );
};

export default Main;