import React from "react";
import Badge from 'react-bootstrap/Badge'

function badge ({texto1, texto2}) {
    return (
        <>
            <Badge className='badge bg-success'>{texto1}</Badge> 
            <Badge className='badge bg-info'>{texto2}</Badge>
        </>
    );
}

export default badge;