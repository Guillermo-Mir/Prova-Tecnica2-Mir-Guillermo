import React from "react";
import '../main.css';

class Inici extends React.Component {
    render() {
        return (
            <main>
                <h1>Inici</h1>
                <p>Benvingut a la pagina de galeria Pokemon</p>
                <p>Tipografia: <b>system-ui</b></p>
                <p>Paleta de colors: <b>Vermell - Blau - Blanc- Negre</b></p>
                <img src="/img/blastoise-grande.webp" className="grande"/>
            </main>
            
        );
    }
}

export default Inici;