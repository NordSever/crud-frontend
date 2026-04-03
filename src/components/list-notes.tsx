// const ListNotes = ({{list}}) => {
//   return (
//     <>
//       <div>
//         {/* {<Note/>.map()} */}

import { useEffect, useState } from "react"

//       </div>
//     </>
//   )
// }

const ListNotes = ({render} : any) => {
  const [list, setList] = useState([])

  useEffect(() => {
    const  getRequestList = async () => {
      const response = await fetch('http://localhost:7070/notes', {
        method: 'GET',
        headers: {
        'Content-Type': 'application/json'
      }
      })

      if(!response.ok){
        return console.error(`Status: ${response.status}`);
      }
      
      let result = await response.json();
      setList(result)
      return console.log(result)
    }
    // getRequestList();
      
    const timeout = setTimeout(getRequestList, 1000);

    // return () => clearInterval(interval);
  }, [list])

  return (
    <>
      <div>
        
      </div>
    </>
  )
}

export default ListNotes;