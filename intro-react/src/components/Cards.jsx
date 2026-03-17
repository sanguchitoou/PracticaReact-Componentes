import React from "react";
import Card from 'react-bootstrap/Card'

function card ({header, title, text}) {
    return (
        <>
            <div className='d-flex justify-content-center'>
                <Card className='card border-primary mb-3 text-center' style={{maxWidth: '18rem'}}>
                    <Card.Header className='card-header'>{header}</Card.Header>
                    <Card.Body className='card-body text-primary'>
                        <Card.Title className='card-title'>{title}</Card.Title>
                        <Card.Text className='card-text'>{text}</Card.Text>
                    </Card.Body>
                </Card>
            </div>
        </>
    );
}

export default card;