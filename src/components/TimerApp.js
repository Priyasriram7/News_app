import React, { useEffect, useState } from 'react'

function TimerApp() {
  // State to keep track of seconds
  const[seconds, setSeconds] = useState(0);
  // State to check if timer is running
  const[running, setRunning] = useState(false);
  //useEffect runs when running is true
  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => {
        setSeconds(prev_val => prev_val + 1);
      }, 1000);//increments every second
    } return () => clearInterval(timer);
  }, [running]//dependency array- runs when 'running' changes
);
  return (
    <div>
      <h2>Timer Application</h2>
      <p>{seconds} Seconds</p>
      <button onClick={()=> setRunning(true)}>Start</button>
      <button onClick={()=> setRunning(false)}>Pause</button>
      <button onClick={()=> setSeconds(0)}>Reset</button>  
    </div>
  )
}
export default TimerApp