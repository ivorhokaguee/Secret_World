import { useState, useCallback, useEffect } from 'react'

import './App.css'
import {wordsList} from "./data/Words.jsx"
import StartScreen from './components/StartScreen'
import OverGame from './components/OverGame'
import Game from './components/Game'

const stages = [
  {id: 1, pag: "start"},
  {id: 2, pag: "ingame"},
  {id: 3, pag: "overgame"},
]

function App() {
  const [pags , setPag] = useState(stages[0].pag)
  const [words] = useState(wordsList)
  console.log(words)
  const startGame = () => {
    setPag(stages[1].pag)
  }
  const verifyLetter =  () => {
    setPag(stages[2].pag)
  }
  const retry = () => {
    setPag(stages[0].pag)
  }

  return (
    <div className='app'>
    
      {pags === "start" && <StartScreen  startGame={startGame} />}
      {pags === "ingame" && <Game verifyLetter={verifyLetter} />}
      {pags === "overgame" && <OverGame retry={retry} />}
       
    </div>
  )
}

export default App
