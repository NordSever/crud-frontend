interface NoteProps {
  id: number;
  content: string;
  onDelete: () => void;
}

const Note: React.FC<NoteProps> = ({ id, content, onDelete }) => {

  const handleDelete = async () => {
    // let id = key.toString(); 
    try{
    let result = await fetch(`http://localhost:7070/notes/${id}`, {
      method: 'delete',
    })

    if(result.ok){
      console.log(`Заметка под номером ${id} удалена`);
      onDelete();
    }
  } catch (error) {
      console.error("Ошибка при удалении:", error);
  }
  }
  return(
    <>
      <div  className="note-card">
        <div className="note-content">
          <p>{content}</p>
        </div>

        <button 
        onClick={handleDelete} 
        className="delete-button"
        aria-label="Удалить заметку"
      >
        ×
      </button>
      </div>
    </>
  )
}


export default Note