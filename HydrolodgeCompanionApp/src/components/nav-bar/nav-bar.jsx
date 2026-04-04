import NavBarOpen from "./nav-bar-open";
import NavBarClosed from "./nav-bar-closed";
import { useState } from "react";

export default function NavBar(){
    const [isOpen, setIsOpen] = useState(false);

    if(isOpen){
        return(<NavBarOpen onClose={() => setIsOpen(false)} />);
    }
    else{
        return(<NavBarClosed onOpen={() => setIsOpen(true)} />);
    }
        
}