import Counter from './counter';
import Batsman from './batsman';

import './App.css'

function App() {
  
 function handleClick(){
      alert('i am clicked')
 }
  return (
    <>
     
      <h1>Vite + React</h1>
      <Batsman></Batsman>
      <Counter></Counter>
      {/* <button onclick='handClick()'>click me</button> normal even lisaner */}
      <button onClick={handleClick}>click me</button>
      <button onClick={() => alert('click-2')}>click me2</button>
      
    </>
  )
}

export default App
