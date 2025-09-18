import React from 'react';
import { useState} from "react";
import { Table } from '@mantine/core';
import TableHeads from './TableHeads';
import TableRows from './TableRows';

const TableR = ({openEd, data, setData, setEditElements}) => {
  const [isSorted, setIsSorted] = useState(false);

  return (  
    <Table stickyHeader ta='center'>
      <Table.Thead>
        <Table.Tr>
          <TableHeads data={data} setData={setData} isSorted={isSorted} setIsSorted={setIsSorted}/>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        {data.map((dataP) => (
          <TableRows dataP={dataP} openEd={openEd} setEditElements={setEditElements}/>
        ))}
      </Table.Tbody>
    </Table>
  );
}
 
export default TableR;