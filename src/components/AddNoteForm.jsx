import { useState } from 'react';
import classes from './AddNoteForm.module.css'

function AddNoteForm({onFormSubmit, onCloseForm, noteId}) {
  const [enteredName, setEnteredName] = useState('');
  const [enteredComment, setEnteredComment] = useState('');

  function nameChangeHandler(event){
    setEnteredName(event.target.value);
  }

  function commentChangeHandler(event){
    setEnteredComment(event.target.value);
  }

  function submitHandler(event){
    event.preventDefault();
    console.log(enteredName);
    onFormSubmit({
      id: noteId,
      name: enteredName,
      comment: enteredComment
    });
    event.target.reset();
  }

  return (
    <form className={classes.form} onSubmit={submitHandler}>
      <label htmlFor="body">Mentee's name</label>
      <input id='name' type="text" onChange={nameChangeHandler} required />
      
      <label htmlFor="name">Comment</label>
      <textarea id="body" rows={3} onChange={commentChangeHandler} required></textarea>

      <div className={classes.actions}>
        <button type="button" onClick={()=>onCloseForm(false)}>Cancel</button>
        <button>Submit</button>
      </div>
    </form>
  );
};

export default AddNoteForm;