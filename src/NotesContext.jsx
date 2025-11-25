import { createContext } from "react";
import { useState } from "react";

export const NotesContext = createContext();

export function NotesContextProvider({children}) {
  const [notes, setNotes] = useState([]);
  const [nextId, setNextId] = useState(0);

  function addNote(name, comment){
    setNotes(prev => [{
      id: nextId,
      name,
      comment,
    }, 
    ...prev]);
    setNextId(prev => prev+1);
  }
  
  return(
    <NotesContext.Provider value={{notes, addNote}}>
      {children}
    </NotesContext.Provider> 
  )
}
