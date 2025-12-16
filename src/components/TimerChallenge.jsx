import React, { useState , useRef} from 'react'
import ResultModal from './ResultModal';

const TimerChallenge = ({title, targetTime}) => {
    const timer = useRef();
    const dialog = useRef();
    const[timeRemaining,setTimeRemaining] = useState(targetTime* 1000);
    const timerActive = timeRemaining > 0 && timeRemaining< targetTime * 1000;
    if(timeRemaining <= 0){
        clearInterval(timer.current);
        dialog.current.open();
    }
    function handleStart(){
        timer.current = setInterval(()=> {
            setTimeRemaining(prev=> prev - 10);
        },10);
    }
    function handleReset(){
        setTimeRemaining(targetTime * 1000);
    }
    function handleStop(){
        dialog.current.open();
        clearInterval(timer.current);
    }
  return (
    <>
        <ResultModal ref={dialog} targetTime={targetTime} result="lost" remainingTime={timeRemaining} reset={handleReset} />
        <section className='challenge'>
            <h2>{title}</h2>
            <p className='challenge-time'>
                {targetTime} second{targetTime > 1 ? "s":""}
            </p>
            <p>
                <button onClick={timerActive ? handleStop : handleStart}>
                    {timerActive ? "Stop" : "Start"} Challenge
                </button>
            </p>
            <p className={timerActive ? "active" : undefined}>
                {timerActive ? "Time is running..." : "Timer inactive"}
            </p>
        </section>
    </>
  )
}

export default TimerChallenge