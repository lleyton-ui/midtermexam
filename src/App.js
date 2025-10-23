import React, { useState } from 'react';
import './App.css';

function App() {
  const [display, setDisplay] = useState('10 Things That Require Zero Talent');

  const handleClick = (value) => {
    const messages = {
      1: 'Being On Time',
      2: 'Making An Effort',
      3: 'Being High Energy',
      4: 'Having A Positive Attitude',
      5: 'Being Passionate',
      6: 'Using Good Body Language',
      7: 'Being Coachable',
      8: 'Doing A Little Extra',
      9: 'Being Prepared',
      0: 'Having A Strong Work Ethic',
      NAME: 'Jeric Lleyton Yabut',
      SUBJ: 'C-PCIT9'
    };
    setDisplay(messages[value] || '10 Things That Require Zero Talent');
  };

  return (
    <div className="container">
      <div className="card">
        <h1>JERIC LLEYTON YABUT - IT3B</h1>
        <div className="display">{display}</div>

        <div className="buttons">
          <div className="row">
            <button onClick={() => handleClick(7)}>7</button>
            <button onClick={() => handleClick(8)}>8</button>
            <button onClick={() => handleClick(9)}>9</button>
          </div>
          <div className="row">
            <button onClick={() => handleClick(4)}>4</button>
            <button onClick={() => handleClick(5)}>5</button>
            <button onClick={() => handleClick(6)}>6</button>
          </div>
          <div className="row">
            <button onClick={() => handleClick(1)}>1</button>
            <button onClick={() => handleClick(2)}>2</button>
            <button onClick={() => handleClick(3)}>3</button>
          </div>
          <div className="row">
            <button onClick={() => handleClick('NAME')}>NAME</button>
            <button onClick={() => handleClick(0)}>0</button>
            <button onClick={() => handleClick('SUBJ')}>SUBJ</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
