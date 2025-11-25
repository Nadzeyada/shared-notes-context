import './App.css'
import { useState } from 'react'
import NotesList from './components/NotesList'
import AddNoteForm from './components/AddNoteForm'
import { NotesContextProvider } from './NotesContext'

function App() {
  const [formIsVisible, setFormIsVisible] = useState(false);

  return (
    <NotesContextProvider>
      <NotesList formIsVisible={formIsVisible} onOpenForm={setFormIsVisible}></NotesList>
      {formIsVisible && <AddNoteForm onCloseForm={setFormIsVisible}/>}
    </NotesContextProvider>
  )
}

export default App
