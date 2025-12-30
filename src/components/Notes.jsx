import React,{useState} from "react";
import NotesForm from "./NotesForm";
import NotesDisplay from "./NotesDisplay";


const Notes = () =>{
 
const [notesArr, setNotesArr] = useState(null)


    return(
        <div>
            <NotesForm  setNotesArr={setNotesArr} />

            <hr />
             <hr />
              <hr />

               <hr />

            <NotesDisplay 
               notesArr = {notesArr}
               setNotesArr = {setNotesArr}
            />

        </div>
    )
}

export default Notes