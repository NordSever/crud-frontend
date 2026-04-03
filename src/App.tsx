// import ListNotes from './components/list-notes'
import MessageSend from  './components/message-send'
import Note from './components/note'
import './App.css'
import React from 'react'
import { useState, useEffect} from 'react'

interface ListType {
  id: number;
  content: string;
}

const App : React.FC = () => {
  // const [list, setList] = useState([])
  // const a = async () => useEffect(() => {
  //   }
  // , [])
  // const [checkbox, setCheckbox] = useState<boolean>(true)
  const [flag, setFlag] = useState<boolean>(false)

  const [list, setList] = useState<ListType[]>([])
  
    useEffect(() => {
      const  getRequestList = async () : Promise<void> => {
        const response = await fetch('http://localhost:7070/notes', {
          method: 'GET',
          headers: {
          'Content-Type': 'application/json'
        }
        })
  
        if(!response.ok){
          return console.error(`Status: ${response.status}`);
        }
        
        let result : ListType[] = await response.json();
        
        setList(result)
        setFlag(false)
        console.log(list)
      }
      getRequestList();


        
      // const timeout = setTimeout(getRequestList, 1000);
  
      // return () => clearInterval(interval);
    }, [flag])

    const updateRequest = () => setFlag(true)
    return (
      <>
        <div className="app">
          <header className="app-header">
          <h1>NOTES</h1>
          <button 
          onClick={updateRequest} 
          className="refresh-button"
          aria-label="Обновить заметки"
        >
          ↻
        </button>
        </header>
        <main className="app-main">
        <div className="notes-list">
          {list.map(({id, content}) => {
            return (
              <Note  key={id} id={id} content={content} onDelete={updateRequest} />
          )
          })}
        </div>
          {/* <ListNotes  render={checkbox}/> */}
        <MessageSend  onMessage={updateRequest}/>
        
        </main>
        </div>
      </>
      
    )
  }
 

export default App
