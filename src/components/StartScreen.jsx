import React from 'react'
import "./StartScreen.css"

const StartScreen = ({startGame}) => {
  return (
    <div className='start'> 
        <h2>SECRET-W#RDS</h2>
        <h2 className='sub_tt'>Jogo de adivinhar a palavra</h2>
        <p>Aperte jogar para iniciar o jogo!</p>
        <button onClick={startGame}>Jogar</button>
    </div>
  )
}

export default StartScreen