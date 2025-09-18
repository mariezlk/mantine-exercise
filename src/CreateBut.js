import { FaPencil } from "react-icons/fa6";
import { Button } from '@mantine/core';

const CreateBut = ({dataP, openEd, setEditElements}) => {

    const getSpecificElement = (element) => {
        
        setEditElements({
            idEd: element.id, 
            nameInputEd: element.name,
            kategorieSelectEd: element.kategorie,
            numberInputEd: element.anzahl,
            lagerSelectEd: element.lagerort
        })
        
        openEd();
    }

    return (  
        <Button variant="light" color="gray" radius="xl" onClick={() => getSpecificElement(dataP)}>
            <FaPencil/>
        </Button>
    );
}
 
export default CreateBut;