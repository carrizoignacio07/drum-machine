import React, { useRef } from 'react'
import './App.css'

export const App = () => {
  const displayRef = useRef();
  const Q = useRef();
  const W = useRef();
  const E = useRef();
  const A = useRef();
  const S = useRef();
  const D = useRef();
  const Z = useRef();
  const X = useRef();
  const C = useRef();
  const audioRef = [ Q, W, E, A, S, D, Z, X, C ];

  const handleClick = (e) => {
    console.log(e.target.value);
    switch (e.target.innerText) {
      case 'Q':
        displayRef.current.innerText = 'Heater-1';
        Q.current.play();
        break;
      case 'W':
        displayRef.current.innerText = 'Heater-2';
        W.current.play();
        break;
      case 'E':
        displayRef.current.innerText = 'Heater-3';
        E.current.play();
        break;
      case 'A':
        displayRef.current.innerText = 'Heater-4';
        A.current.play();
        break;
      case 'S':
        displayRef.current.innerText = 'Clap';
        S.current.play();
        break;
      case 'D':
        displayRef.current.innerText = 'Open-HH';
        D.current.play();
        break;
      case 'Z':
        displayRef.current.innerText = "Kick-n'-Hat";
        Z.current.play();
        break;
      case 'X':
        displayRef.current.innerText = 'Kick';
        X.current.play();
        break;
      case 'C':
        displayRef.current.innerText = 'Closed-HH';
        C.current.play();
        break;
    }
  };

  const handleKeyDown = (e) => {
    audioRef.forEach((audio) => {
      if (audio.current.id === e.key.toUpperCase()) {
        audio.current.play();
        displayRef.current.innerText = audio.current.parentElement.id;
      }
    });
  };

  document.addEventListener('keydown', handleKeyDown);

  return (
    <>
      <div id="drum-machine">
        <div id="display" ref={displayRef}>
        </div>
        <div id="container">
          <div className="drum-pad" id="Heater-1" onClick={handleClick}><audio className="clip" id="Q" ref={Q} src="https://s3.amazonaws.com/freecodecamp/drums/Heater-1.mp3"></audio>Q</div>
          <div className="drum-pad" id="Heater-2" onClick={handleClick}><audio className="clip" id="W" ref={W} src="https://s3.amazonaws.com/freecodecamp/drums/Heater-2.mp3"></audio>W</div>
          <div className="drum-pad" id="Heater-3" onClick={handleClick}><audio className="clip" id="E" ref={E} src="https://s3.amazonaws.com/freecodecamp/drums/Heater-3.mp3"></audio>E</div>
          <div className="drum-pad" id="Heater-4" onClick={handleClick}><audio className="clip" id="A" ref={A} src="https://s3.amazonaws.com/freecodecamp/drums/Heater-4_1.mp3"></audio>A</div>
          <div className="drum-pad" id="Clap" onClick={handleClick}><audio className="clip" id="S" ref={S} src="https://s3.amazonaws.com/freecodecamp/drums/Heater-6.mp3"></audio>S</div>
          <div className="drum-pad" id="Open-HH" onClick={handleClick}><audio className="clip" id="D" ref={D} src="https://s3.amazonaws.com/freecodecamp/drums/Dsc_Oh.mp3"></audio>D</div>
          <div className="drum-pad" id="Kick-n'-Hat" onClick={handleClick}><audio className="clip" id="Z" ref={Z} src="https://s3.amazonaws.com/freecodecamp/drums/Kick_n_Hat.mp3"></audio>Z</div>
          <div className="drum-pad" id="Kick" onClick={handleClick}><audio className="clip" id="X" ref={X} src="https://s3.amazonaws.com/freecodecamp/drums/RP4_KICK_1.mp3"></audio>X</div>
          <div className="drum-pad" id="Closed-HH" onClick={handleClick}><audio className="clip" id="C" ref={C} src="https://s3.amazonaws.com/freecodecamp/drums/Cev_H2.mp3"></audio>C</div>
        </div>
      </div>
    </>
  )
}
