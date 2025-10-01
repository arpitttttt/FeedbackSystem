import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("")
  const [ratings, setRating]=useState(1)
  const [feedbacks, setFeedback]=useState([])

  const countRatings=(star)=>{
    return feedbacks.filter((f)=>f.rating===star).length
  }

  const handlerSubmit=(e)=>{
    e.preventDefault()
    const newFeedback={name, rating: Number(ratings)}
    setFeedback([...feedbacks, newFeedback])

    setName("")
    setRating(1)
  }

  const deleteHandler=(index)=>{
    const updated=feedbacks.filter((_,i)=>i!==index)
    setFeedback(updated)
  }

  return (
    <>
    <h1>Overall Ratings</h1>
    <div>
      <div>*{countRatings(1)}</div>
      <div>**{countRatings(2)}</div>
      <div>***{countRatings(3)}</div>
      <div>****{countRatings(4)}</div>
      <div>*****{countRatings(5)}</div>
    </div>
    <div>
    <h1>
      Feedback Form
    </h1>
    <form onSubmit={handlerSubmit}>
    <div>Enter your Name 
       <input type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
      </div>
      <div>
        Choose Ratings 
        <select value={ratings} onChange={(e)=>setRating(e.target.value)}>
          <option value={1} >1</option>
          <option value={2} >2</option>
          <option value={3} >3</option>
          <option  value={4}>4</option>
          <option  value={5}>5</option>
        </select>
        <button type="submit">Submit</button>
      </div>
      </form>
      <h1>All Feedbacks</h1>
      {feedbacks.map((f,i)=>{
        return(
        <div key={i}>{f.name}, {f.rating}
         <button onClick={()=>deleteHandler(i)}>Delete</button>
         {/* <button onClick={()=>editHandler(i)}>Edit</button> */}
        </div>
        
        )

      })}
      </div>
    </>
  )
}

export default App
