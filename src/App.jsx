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
  // states das pagina
  const [pags , setPag] = useState(stages[0].pag)
  const [words] = useState(wordsList) 

  // states para atribuir Categoria e Palavra
  const [pickedCategory, setPickedCategory] = useState("")
  const [pickedWords, setPickedWords] = useState("")
  const [letter, setLetter] = useState([])

  const  pickedCategoryAndWords = () => {
    const categories = Object.keys(words)
    const category = categories[Math.floor(Math.random() * Object.keys(words).length)]
    console.log(category)

    const word = words[category][Math.floor(Math.random() * words[category].length)]
    console.log(word)

    return {category, word}
  }


  // estagios do jogo
  const startGame = () => {
    const {category, word} = pickedCategoryAndWords()
    
    let worldletters = word.split("")
    worldletters = worldletters.map((l) => l.toLowerCase())
    
    setPickedCategory(category)
    setPickedWords(word)
    setLetter(worldletters)
    
    console.log("categ: "+category+" words: "+word)
    console.log(worldletters)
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
