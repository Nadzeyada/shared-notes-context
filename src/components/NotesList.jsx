import Note from './Note';
import classes from './NoteList.module.css';

function NotesList() {
  //const [notes, setNotes] = useState([]);

  return (
      <ul className={classes.notes}>
        <Note name='Frania' comment='Good job was done!'/>
        <Note name='Frania' comment='Good job was done!'/>
        <Note name='Frania' comment='Good job was done!'/>
      </ul>
  )
};

export default NotesList;