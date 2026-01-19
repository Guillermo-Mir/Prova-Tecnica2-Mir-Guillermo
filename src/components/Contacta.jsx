import React, { useRef, useEffect } from "react";

const Contacta = () => {

    const nombreRef = useRef(null);
    
    useEffect(() => {
        if (nombreRef.current) {
            nombreRef.current.focus();
        }
    }, []); 

    return (
        
        <div role="main">
            <header>
                <div>
                    <h1 className="contacta-titulo">Contacta amb Nosaltres</h1>
                </div>
            </header>

            <section role="region" aria-labelledby="form-heading">

                <form>
                    <div>
                        <label htmlFor="nom" > Nom </label><br/>
                        <input
                            id="nom" 
                            ref={nombreRef} 
                            type="text"
                            placeholder="El teu nom"
                            aria-label="Introdueix el teu nom" 
                        />
                    </div>
                    <div>
                        <label htmlFor="email" >Email</label><br/>
                        <input
                            id="email"
                            type="email"
                            placeholder="el teu@email.com"
                            aria-label="Introdueix el teu correu electronic"
                           
                        />
                    </div>
                    <div>
                        <label htmlFor="mensaje" >Missatge</label><br/>
                        <textarea
                            id="mensaje" 
                            rows="3"
                            aria-label="Escriu el teu missatge o consulta"
                        />
                    </div>

                    <div role="button" tabIndex="0" id="button" >Enviar Missatge</div>
                </form>
            </section>
        </div>
    );
};


export default Contacta;