import { NavLink } from "react-router-dom";
import styles from "./NavBar.module.css";
import {  useImperativeHandle, useState } from "react";
import type {Ref} from 'react';

export interface NavbarRef {
    videoSelected: (isSelected: boolean) => void;
}

interface NavbarProps {
    ref?: Ref<NavbarRef>;
}

const Navbar = ({ref}: NavbarProps) => {

    const [streamVisible, setStreamVisisble] = useState(false);

    useImperativeHandle(ref, () => ({
        videoSelected(isSelected) {
           setStreamVisisble(isSelected); 
        },
    }));


    return (
        <nav id="NavBar" >
            <ul  >
                <li>
                    <NavLink className={({isActive}) => isActive ? styles.active : undefined} to="/upload">Upload</NavLink>
                </li>
                {streamVisible && 
                <li>
                    <NavLink className={({isActive}) => isActive ? styles.active : undefined} to="/stream">Stream</NavLink>
                </li> 
                }
                <li>
                    <NavLink className={({isActive}) => isActive ? styles.active : undefined} to="/search">Search</NavLink>
                </li>                
                <li >
                    <NavLink className={({isActive}) => isActive ? styles.active : undefined} to="/calendar">Calender</NavLink>
                </li>
                <li >
                    <NavLink className={({isActive}) => isActive ? styles.active : undefined} to="/stats">Stats</NavLink>
                </li>
                
            </ul>
        </nav>
    );
};

export default Navbar;