import React,{useState,useEffect} from "react";
import axios from "axios";

// import { API_URL } from "../data";

const API_URL = import.meta.env.VITE_API_URL

const NotesDisplay = ({setNotesArr, notesArr})=>{

    


    useEffect(()=>{

        // console.log("helloooooo")
       axios.get(`${API_URL}/notes`)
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