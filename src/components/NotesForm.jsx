import React,{useState} from "react";
import axios from "axios"


const API_URL = import.meta.env.VITE_API_URL
const NotesForm = ({setNotesArr}) =>{

    const [notesObj, setNotesObj] = useState(()=>{
        return {
            title: "",
            text: "", 
            color: ""
        }
    }) 

    

    console.log(notesObj)

    const {title,text,color} = notesObj


   async function handleSubmit(e){
        e.preventDefault() 
        //  console.log(notesObj)
        // saves notes in backend

        const response = await axios.post(`${API_URL}/add-notes`,{ title,text,color })
        const notesData = response.data.data

       setNotesArr(notesData)



    }
 



    return(
        <div className="notes">
             <form onSubmit={handleSubmit}>
                <input type="text"  
                placeholder="Enter Title"
                onChange={e => setNotesObj({...notesObj, title: e.target.value})}
                value={title}
                 />
                 <textarea  
                   placeholder="Enter Notes..."
                   onChange={e => setNotesObj({...notesObj, text: e.target.value})}
                   value={text}
                 ></textarea>
                 <label htmlFor="color">Color</label>
                 <input type="color" id="color"
                  onChange={e => setNotesObj({...notesObj, color: e.target.value})}
                 />
                 <button type="submit"> Submit </button>
             </form>

        </div>
    )
}

export default NotesForm