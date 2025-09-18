import { useState } from "react";
import { Button, Modal, Text, Input, Select, NumberInput, Alert} from '@mantine/core';

const Create = ({data, opened, close, createElements, setCreateElements}) => {
    
  const [showIncompAlert, setShowIncompAlert] = useState(false);

  const postData = () => {
    if (!createElements.nameInput || !createElements.kategorieSelect || !createElements.lagerSelect || createElements.numberInput === null) {
      setShowIncompAlert(true);
      return
    }

    const maxId = data.reduce((max, thing) => Math.max(max, thing.id), 0);
    const newId = maxId + 1;

    fetch(`http://localhost:8080/things`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ 
        id: newId + "",
        name:  createElements.nameInput,
        kategorie: createElements.kategorieSelect,
        anzahl: createElements.numberInput,
        lagerort: createElements.lagerSelect
      })
    })

    window.location.reload();
  }

  return (  
    <Modal opened={opened} onClose={close} title="Neues Element erstellen" centered>
      <>
        {showIncompAlert &&
        <Alert variant="light" color="red" title="Fehlerhafte Eingabe" mb='xs'>
          Um eine neues Element hinzuzufügen, müssen alle Felder ausgefüllt sein! Bitte korrigiere deine Eingabe.
        </Alert>
        }
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Name:</Text>
        <Input value={createElements.nameInput} onChange={(event) => setCreateElements((prevS) => ({...prevS, nameInput: event.target.value,}))} variant="filled" radius="lg" placeholder="Der Name des Elements ist..." />
        <br/>
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Kategorie:</Text>
        <Select value={createElements.kategorieSelect} onChange={(value) => setCreateElements((prevS) => ({...prevS, kategorieSelect: value,}))} variant="filled" radius="lg" placeholder="Das Elememt gehört zu der Kategorie..." data={['Kategorie1', 'Kategorie2', 'Kategorie3', 'Kategorie4']}/>
        <br/>
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Anzahl:</Text>
        <NumberInput value={createElements.numberInput} onChange={(value) => setCreateElements((prevS) => ({...prevS, numberInput: value,}))} variant="filled" radius="lg" placeholder="Die aktuell verfügbare Anzahl des Elements ist..."/>
        <br/>
        <Text ml='xs' fw={500} c='rgba(140, 165, 255, 1)'>Lagerort:</Text>
        <Select value={createElements.lagerSelect} onChange={(value) => setCreateElements((prevS) => ({...prevS, lagerSelect: value,}))} variant="filled" radius="lg" placeholder="Der Lagerort des Elements ist..." data={['Halle1', 'Halle2', 'Raum1', 'Produktion1']}/>
        <br/>
        <Button variant="light" color="green" mr='xs' onClick={postData}>Hinzufügen</Button>
        <Button variant="light" color="gray" onClick={close}>Abbrechen</Button>
      </>
    </Modal>
  );
}
 
export default Create;