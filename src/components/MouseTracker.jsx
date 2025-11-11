import React, { useEffect, useState } from 'react'

const MouseTracker = () => {

       const [mouseX, setMouseX]=useState(0);
       const [mouseY, setMouseY]=useState(0);
       const [isTracking, setIsTracking]=useState(true);

       const handleMouseMove=(event)=>{
        setMouseX(event.clientX);
        setMouseY(event.clientY);
       }

       useEffect(()=>{
        if(isTracking){
            window.addEventListener("mousemove",handleMouseMove)
        }
        return ()=>{
            window.removeEventListener("mousemove",handleMouseMove)
        }
       }, [isTracking])

    return (
    <div>
        <button onClick={() => setIsTracking(prev => !prev)}>{isTracking ? "Stop Tracking":"Start Tracking"}</button>

        {isTracking ? (
          <div>
            <p>X Position: {mouseX}</p>
            <p>Y Position: {mouseY}</p>
          </div>
        ): (
            <p>Tracking Paused</p>
        )}
    </div>
    );
}

export default MouseTracker