import classes from './AddNoteForm.module.css'

function AddNoteForm() {
  return (
    <form className={classes.form}>
      <label htmlFor="body">Mentee's name</label>
      <textarea id="body" rows={3} required></textarea>

      <label htmlFor="name">Comment</label>
      <input id='name' type="text" required />

      <div className={classes.actions}>
        <button type="button">Cancel</button>
        <button>Submit</button>
      </div>
    </form>
  );
};

export default AddNoteForm;