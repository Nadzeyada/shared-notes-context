import './App.css'
import NotesList from './components/NotesList'
import AddNoteForm from './components/AddNoteForm'
import { useState } from 'react';

function App() {
  const [notes, setNotes] = useState([]);
  const [formIsVisible, setFormIsVisible] = useState(false);
  const [nextId, setNextId] = useState(0);

  function addNote(note){
    setNotes(prev => [note, ...prev]);
    setNextId(prev => prev+1);
  }

  return (
    <>
      <NotesList notes={notes} formIsVisible={formIsVisible} onOpenForm={setFormIsVisible}></NotesList>
      {formIsVisible && <AddNoteForm onFormSubmit={addNote} noteId={nextId} onCloseForm={setFormIsVisible}/>}
    </>
    
  )
}

export default App
