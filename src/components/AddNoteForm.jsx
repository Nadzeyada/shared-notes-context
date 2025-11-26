import { useState } from 'react';
import classes from './AddNoteForm.module.css'
import { useContext } from 'react';
import { NotesContext } from '../NotesContext';
import Portal from './Portal';

function AddNoteForm({ onCloseForm }) {
  const [enteredName, setEnteredName] = useState('');
  const [enteredComment, setEnteredComment] = useState('');
 
  const {addNote} = useContext(NotesContext);

  function nameChangeHandler(event){
    setEnteredName(event.target.value);
  }

  function commentChangeHandler(event){
    setEnteredComment(event.target.value);
  }

  function submitHandler(event){
    event.preventDefault();
    addNote(enteredName, enteredComment);
    setEnteredName('');
    setEnteredComment('');
  }

  return (
    <Portal>
      <div className={classes.backdrop} onClick={()=>onCloseForm(false)} />
      <div className={classes.modal}>
        <form className={classes.form} onSubmit={submitHandler}>
          <label htmlFor="body">Mentee's name</label>
          <input id='name' type="text" onChange={nameChangeHandler} value={enteredName} required />
          
          <label htmlFor="name">Comment</label>
          <textarea id="body" rows={3} onChange={commentChangeHandler} value={enteredComment} required></textarea>

          <div className={classes.actions}>
            <button type="button" onClick={()=>onCloseForm(false)}>Cancel</button>
            <button>Submit</button>
          </div>
        </form>
      </div>

    </Portal>

  );
};

export default AddNoteForm;