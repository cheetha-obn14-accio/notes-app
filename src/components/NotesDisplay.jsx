import React,{useState,useEffect} from "react";
import axios from "axios";

const NotesDisplay = ({setNotesArr, notesArr})=>{

    


    useEffect(()=>{

        // console.log("helloooooo")
       axios.get("http://localhost:5047/notes")
       .then(res => setNotesArr(res.data.data) )
       .catch(err => console.log(err))
    },[])


    return(
        <div>
            {
                notesArr && (
                   notesArr.map(({id, title, text, color}) => (
                     <div key={id} style={{ backgroundColor: color || "white"}}> 
                         <h1>{title}</h1>
                         <p>{text}</p>
                     </div>
                   ))
                )
            }
        </div>
    )
}

export default NotesDisplay



// let x = a || 10


// let obj = {
//     a: 10, 
//     n: {
//         c: 10, 
//         k : {
//             l:100
//         }
//     }
// }

// console.log(obj.n.k.l)