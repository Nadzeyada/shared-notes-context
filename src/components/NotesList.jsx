import Note from './Note';
import classes from './NoteList.module.css';
import { useContext } from 'react';
import { NotesContext } from '../NotesContext';

function NotesList({formIsVisible, onOpenForm}) {
  const {notes}=useContext(NotesContext);

  return (
    <>
      {notes.length ? 
        (<ul className={classes.notes}>
          {notes.map(note => <Note name={note.name} comment={note.comment} key={note.id}></Note>)}
        </ul>
        ) : (
          <h2>There is no notes yet.</h2>
        )}
      {!formIsVisible && <button type="button" className={classes.button} onClick={()=>onOpenForm(true)}>Add Note</button>}
    </>
  )
};

export default NotesList;