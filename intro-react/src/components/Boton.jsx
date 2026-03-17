import React from "react"

const boton = ({texto, onClick}) => {
    return (
        <>
            <button className='boton1' onClick={onClick}>{texto}</button>
        </>
    );
}

export default boton