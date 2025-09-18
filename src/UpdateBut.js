import React from 'react';
import Swal from 'sweetalert2';
import { Button } from '@mantine/core';

const UpdateBut = ({dataP, updown}) => {

    const updateAnzahl = (things, value) => {
        let updatedAnzahl = things.anzahl;
    
        if (value === 'plus') {
            updatedAnzahl += 1;
        } 
        else if (value === 'minus') {
            if (things.anzahl > 1) {
                updatedAnzahl -= 1;
            } else {
                Swal.fire({
                    title: "Bist du dir sicher?",
                    text: "Da die aktuell vorhandene Stückzahl bei 1 ist, wird das Element beim verringern der Anzahl aus der Liste gelöscht!",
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
                return; 
            }
        }
    
        // Führe den `fetch`-Aufruf durch, wenn kein Löschvorgang stattfindet.
        fetch(`http://localhost:8080/things/${things.id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ anzahl: updatedAnzahl })
        })
    
        window.location.reload();
    }

    return (  
        <>
            {updown == '+' ?
                <Button variant="light" color="green" radius="xl" mr='xs' onClick={() => updateAnzahl(dataP, 'plus')}>+1</Button>
            :
                <Button variant="light" color="yellow" radius="xl" mr='xs' onClick={() => updateAnzahl(dataP, 'minus')}>-1</Button>
            }
        </>
    );
}
 
export default UpdateBut;