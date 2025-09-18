import React from 'react';
import { useState, useEffect } from "react";
import { Button, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { FaPlus } from "react-icons/fa";
import TableR from './TableA';
import Edit from './Edit';
import Create from './Create';

function App() {
  const [createElements, setCreateElements] = useState({
    nameInput: '',
    kategorieSelect: '',
    numberInput: null,
    lagerSelect: '',
  });

  const [editElements, setEditElements] = useState({
    idEd: '',
    nameInputEd: '',
    kategorieSelectEd: '',
    numberInputEd: null,
    lagerSelectEd: '',
  });

  const [opened, { open, close }] = useDisclosure(false);
  const [openedEd, { open: openEd, close: closeEd }] = useDisclosure(false);
  const [data, setData] = useState([]);//sammeln der Daten aus dem json

  useEffect(() => {
    fetch('http://localhost:8080/things') 
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => setData(data))
      .catch(error => console.error('Error fetching data:', error));
  }, []); //fetch/ get der DAten aus dem json & data aktualisieren

  return (
    <>
      <Title order={1} ta='center' m='lg' c='rgba(140, 165, 255, 1)'>
        xxx
      </Title>
      <Create data={data} opened={opened} close={close} createElements={createElements} setCreateElements={setCreateElements}/>
      <Edit openedEd={openedEd} closeEd={closeEd} editElements={editElements} setEditElements={setEditElements}/>
      <Button onClick={open} ml='xl' variant="light" c='rgba(140, 165, 255, 1)' radius="xl" mt='xs' mb='md'>
        <FaPlus style={{ marginRight: '10px' }} />
        Neues Element erstellen
      </Button>
      <TableR openEd={openEd} data={data} setData={setData} setEditElements={setEditElements}/>
    </>
  );
}

export default App;