import React from "react";
import { FaBars } from 'react-icons/fa'; 
import '../main.css';

class Header extends React.Component {

    render() {        
        return (
            <header>
                
                <div>

                    <div>
                        <img src="/img/logo.webp" alt="Logo de Pokeball" className="logo"/>
                    </div>
                    <nav>
                        <ul>
                            <li>
                                <a href="#">
                                    Inici
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    Galería d'imatges
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    Contacta
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
            </header>
        );
    }
}

export default Header;