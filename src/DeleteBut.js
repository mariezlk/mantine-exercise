import React from 'react';
import Swal from 'sweetalert2';
import { Button } from '@mantine/core';

const DeleteBut = ({dataP}) => {

    const deletething = (things) => {
        Swal.fire({
            title: "Bist du dir sicher?",
            text: "Möchten Sie dieses Element wirklich löschen?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#e61919",
            cancelButtonColor: "#808080",
            confirmButtonText: "Unwiderruflich löschen!",
            cancelButtonText: "Abbrechen"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:8080/things/${things.id}`, {
                method: 'DELETE',
                })
        
                window.location.reload();
            }
        });
    }

    return (  
        <Button variant="light" color="red" radius="xl" onClick={() => deletething(dataP)}>
            Löschen
        </Button>
    );
}
 
export default DeleteBut;