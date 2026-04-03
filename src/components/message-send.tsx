import { useState } from "react";

interface Props {
  onMessage: () => void;
}


const MessageSend  = ({onMessage} : Props) => {

  const [message, setMessage] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if(!message.trim()) {
      return;
    }
    
    try {
      const response = await fetch("http://localhost:7070/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({"content": message}), // Отправляем данные в JSON формате
      });
      
      if (response.ok) {
        console.log("Сообщение отправлено");
        onMessage();
      }
    } catch (error) {
      console.error("Ошибка при отправке:", error);
    }
  };
return(
  <>
    <div className="notes-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <textarea placeholder="Введите текст заметки " name="name" id="message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)}/>
        </div>
        <button>Send</button>
      </form>
    </div>
  </>)
}

export default MessageSend;
