/* En versiones anteriores se necesita incluir o cuando trabajemos con Hooks*/
/* import React from 'react'; */
import '../hojas-de-estilo/Testimonio.css';

/* Un elemento */
/* export */ function Testimonio (props) {
    /* props si ocupamps argumentos */
    return(
        <div className='contenedor-testimonio'>
            {/* Cambiar el alt por props del nombre. */}
            <img className='imagen-testimonio' src={require(`../imagenes/testimonio-${props.imagen}.png`)} alt='Foto de Emma'/>
            <div className='contenedor-texto-testimonio'>
                <p className='nombre-testimonio'><strong>{props.nombre}</strong> en {props.pais} </p>
                <p className='cargo-testimonio'> {props.cargo} en <strong>{props.empresa}</strong> </p>
                <p className='texto-testimonio'>"{props.testimonio}"</p>
            </div>
        </div>
    );
}

/* Se usa { para incluir codigo js } */

/* Varios elementos */
export default Testimonio;
