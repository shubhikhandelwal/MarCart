import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./header/Header";
import Footer from "./footer/Footer";

function Layout(){ 
    console.log("Layout component is rendering...");
    return(
    <div className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-grow">
                <Outlet /> 
            </div>
            <Footer />
    </div>
    )
}

export default Layout 
