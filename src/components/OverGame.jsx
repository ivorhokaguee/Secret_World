import React from 'react'
import "./OverGame.css"
const OverGame = ({retry, score}) => {
  return (
    <div className='OverGame'>
      <p>sua pontuação e: <span className='endPoint'>{score}</span></p>
      <button onClick={retry}>Reiniciar</button>
    </div>
    
  )
}

export default OverGame