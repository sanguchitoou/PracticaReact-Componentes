import React from "react";
import Alert from 'react-bootstrap/Alert';

function alert ({texto}) {
    return (
        <>
            <Alert className='alert alert-info'>{texto}</Alert>
        </>
    );
}

export default alert