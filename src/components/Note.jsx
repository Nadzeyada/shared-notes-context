import classes from './Note.module.css'

function Note({name, comment}) {
  return (
    <li className={classes.note}>
      <h2 className={classes.name}>Mentee: {name}</h2>
      <p className={classes.text}>{comment}</p>
    </li>
  )
}

export default Note;