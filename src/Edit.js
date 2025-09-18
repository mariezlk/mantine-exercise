import { useState } from "react";
import { Button, Modal, Text, Input, Select, NumberInput, Alert} from '@mantine/core';

const Edit = ({openedEd, closeEd, editElements, setEditElements}) => {
  
  const [showIncompAlertEd, setShowIncompAlertEd] = useState(false);

  const putData = () => {
    if (!editElements.nameInputEd || !editElements.kategorieSelectEd || !editElements.lagerSelectEd || editElements.numberInputEd === null) {
      setShowIncompAlertEd(true);
      return
    }

    fetch(`http://localhost:8080/things/${editElements.idEd}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        id: editElements.idEd,
        name:  editElements.nameInputEd,
        kategorie: editElements.kategorieSelectEd,
        anzahl: editElements.numberInputEd,
        lagerort: editElements.lagerSelectEd
      })
    })

    window.location.reload();
  }

  return (  
    <Modal opened={openedEd} onClose={closeEd} title="Gewähltes Element bearbeiten" centered>
      <>
        {showIncompAlertEd &&
          <Alert variant="light" color="red" title="Fehlerhafte Eingabe" mb='xs'>
            Um die Änderungen zu speichern, müssen alle Felder ausgefüllt sein! Bitte korrigiere deine Eingabe.
          </Alert>
        }
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Name:</Text>
        <Input value={editElements.nameInputEd} onChange={(event) => setEditElements((prevS) => ({...prevS, nameInputEd: event.target.value,}))} variant="filled" radius="lg" placeholder="Der Name des Elements ist..." />
        <br/>
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Kategorie:</Text>
        <Select value={editElements.kategorieSelectEd} onChange={(value) => setEditElements((prevS) => ({...prevS, kategorieSelectEd: value,}))} variant="filled" radius="lg" placeholder="Das Elememt gehört zu der Kategorie..." data={['Kategorie1', 'Kategorie2', 'Kategorie3', 'Kategorie4']}/>
        <br/>
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Anzahl:</Text>
        <NumberInput value={editElements.numberInputEd} onChange={(value) => setEditElements((prevS) => ({...prevS, numberInputEd: value,}))} variant="filled" radius="lg" placeholder="Die aktuell verfügbare Anzahl des Elements ist..."/>
        <br/>
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Lagerort:</Text>
        <Select value={editElements.lagerSelectEd} onChange={(value) => setEditElements((prevS) => ({...prevS, lagerSelectEd: value,}))} variant="filled" radius="lg" placeholder="Der Lagerort des Elements ist..." data={['Halle1', 'Halle2', 'Raum1', 'Produktion1']}/>
        <br/>
        <Button variant="light" color="green" mr='xs' onClick={putData}>Änderungen speichern</Button>
        <Button variant="light" color="gray" onClick={closeEd}>Abbrechen</Button>
      </>
    </Modal>
  );
}
 
export default Edit;