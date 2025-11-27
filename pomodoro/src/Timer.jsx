import {useEffect, useRef, useState} from 'react';
import StartButton from './StartButton';


const workTime = 10;
const breakTime = 5;

function Timer () {
    const [isActive, setIsActive] = useState(false);
    const [timeLeft, setTimeLeft] = useState(workTime);
    const [mode, setMode] = useState("work");

    const soundBreak = useRef(null);
    const soundWork = useRef(null);

    useEffect(() => {
        soundBreak.current = new Audio("/temple bell sound effect _ temple bell sound no copyright.mp3");
        soundWork.current = new Audio("/School Bell Sound Effect No Copyright.mp4")
    }, [])

    useEffect(() => {
        if (!isActive) return;
        if (timeLeft === 0) {
            if (mode === "work") {
                soundBreak.current.play();
                setMode("break");
                setTimeLeft(breakTime);
            } else {
                soundWork.current.play();
                setMode("work");
                setTimeLeft(workTime);
            }
            return;
        }

        const interval = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);
        return () => clearInterval(interval);

    }, [isActive, timeLeft, mode]);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(workTime);
    };

    const minutes = Math.floor((timeLeft / 60));
    const remainingSeconds = timeLeft % 60;

    const skipPeriod = () => {
        if (mode === "work") {
            setMode("break");
            setTimeLeft(breakTime);
        } else {
            setMode("work");
            setTimeLeft(workTime);
        }
    };

    // PROGRESS VALUES
    const totalTime = mode === "work" ? workTime : breakTime;
    const progress = (1 - timeLeft / totalTime) * 100;
    // RING SETTINGS
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;
    // DYNAMIC BACKGROUND
    const backgroundColor = mode === "work" ? "#f44336" : "#2196f3";

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: mode === "work" ? "#f44336" : "#2196f3",
                transition: "background-color 0.3s ease",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
        }}>
            <h2>
                {mode === "work" ? "Work Timer" : "Break Time"}
            </h2>
            <h1>
                {minutes}:{remainingSeconds < 10 ? '0' : ''}{remainingSeconds}</h1>
            {/*CIRCULAR RING PROGRESS*/}
            <svg width="200" height="200">
                <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    stroke="#ddd"
                    fill="none"
                    strokeWidth="10"
                />
                <circle
                    cx="100"
                    cy="100"
                    r={radius}
                    stroke={mode ==="work" ? "#4caf50" : "#2196f3"}
                    fill="none"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform="rotate (-90 100 100)"
                    style={{transition: "stroke-dashoffset 0.3s linear"}}
                />
            </svg>
            <div style={{marginTop: "20px"}}>
                <StartButton
                    label={isActive ? 'Pause' : 'Start'}
                    onClick={() => setIsActive(prev => !prev)}
                />
                <StartButton label="Reset" onClick={resetTimer} />
                <StartButton label="Skip" onClick={skipPeriod} />
            </div>
            {/*PROGRESS BAR*/}
            <div style = {{
                width: "300px",
                height: "10px",
                background: "ddd",
                borderRadius: "5px",
                margin: "20px auto",
                overflow: "hidden",
            }}>
                <div style= {{
                    height: "100%",
                    width: `${progress}%`,
                    background: mode === "work" ? "#4caf50" : "#2196f3",
                    transition: "width 0.3s linear",
                }} />
            </div>
        </div>
    );
}

export default Timer;