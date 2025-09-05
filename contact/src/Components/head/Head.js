import React, { useEffect } from "react";
import './Head.css'

export default function Header(){
    useEffect(()=>{
        console.log('Header Mounted')
        return()=>{
            window.confirm('Are you sure to leave this page?');
        }
    },[])
    return(
        <header className="myheader">Hello World</header>
    )
}