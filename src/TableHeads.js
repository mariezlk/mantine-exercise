import React from 'react';
import { Button, Table } from '@mantine/core';

const TableHeads = ({data, setData, isSorted, setIsSorted}) => {

  const sortby = (value) => {
    if(value == 'name'){
      var sortedData = data.sort((a, b) => 
        a.name.localeCompare(b.name)
      );
    }
    else if(value == 'kategorie'){
      var sortedData = data.sort((a, b) => 
        a.kategorie.localeCompare(b.kategorie)
      );
    }
    else if(value == 'anzahl'){
      var sortedData = data.sort((a, b) => 
        a.anzahl - b.anzahl
      );
    }
    else if(value == 'lager'){
      var sortedData = data.sort((a, b) => 
        a.lagerort.localeCompare(b.lagerort)
      );
    }

    setData(isSorted ? sortedData.reverse() : sortedData); 
    setIsSorted(!isSorted);
  }

  return (  
    <>
      <Table.Th ta='center' c='rgba(140, 165, 255, 1)'></Table.Th>
      <Table.Th ta='center'><Button variant="transparent" c='rgba(140, 165, 255, 1)' onClick={() => sortby('name')}>Name</Button></Table.Th>
      <Table.Th ta='center'><Button variant="transparent" c='rgba(140, 165, 255, 1)' onClick={() => sortby('kategorie')}>Kategorie</Button></Table.Th>
      <Table.Th ta='center'><Button variant="transparent" c='rgba(140, 165, 255, 1)' onClick={() => sortby('anzahl')}>Anzahl</Button></Table.Th>
      <Table.Th ta='center'><Button variant="transparent" c='rgba(140, 165, 255, 1)' onClick={() => sortby('lager')}>Lagerort</Button></Table.Th>
      <Table.Th ta='center' c='rgba(140, 165, 255, 1)'>Optionen</Table.Th>
    </>
  );
}
 
export default TableHeads;