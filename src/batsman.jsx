import { useState } from "react"

export default function Batsman(){
   const [runs, setRuns] = useState(0);
   const [sixes, setSixes] = useState(0);
   const [fours, setFours] = useState(0)

    const handleSingle = () =>{
        const updateRuns = runs+1;
        setRuns(updateRuns);
    }
    const handleFour = () =>{
        const updateRuns1 = runs+4;
        const updateFours = fours+1;
        setFours(updateFours);
        setRuns(updateRuns1);
    }
    const handleSix = () =>{
        const updateRuns2 = runs+6;
        const updateSixes = sixes+1;
        setSixes(updateSixes);
        setRuns(updateRuns2);
    }
    return(
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Four: {fours} </small></p>
            <p><small>six: {sixes}</small></p>

            {
                runs > 50 && <p>Your Score is: 50</p>
            }
            {
                runs>100 && <p>Your Score is: 100</p>
            }
            <h1>Score: {runs} </h1>
            <button onClick={handleSingle} >Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}