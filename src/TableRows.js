import React from 'react';
import { Table } from '@mantine/core';
import CreateBut from './CreateBut';
import DeleteBut from './DeleteBut';
import UpdateBut from './UpdateBut';

const TableRows = ({dataP, openEd, setEditElements}) => {
    return (  
        <Table.Tr key={dataP.id}>
            <Table.Td>
                <CreateBut dataP={dataP} openEd={openEd} setEditElements={setEditElements}/>
            </Table.Td>
            <Table.Td>{dataP.name}</Table.Td>
            <Table.Td>{dataP.kategorie}</Table.Td>
            <Table.Td>{dataP.anzahl}</Table.Td>
            <Table.Td>{dataP.lagerort}</Table.Td>
            <Table.Td>
                <UpdateBut dataP={dataP} updown='+'/>
                <UpdateBut dataP={dataP} updown='-'/>
                <DeleteBut dataP={dataP}/>
            </Table.Td>
        </Table.Tr>
    );
}
 
export default TableRows;