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
  const [letters, setLetters] = useState([])

  const [guessedLetters, setGuessedLetters] = useState([])
  const [wrongLetters, setWrongLetters] = useState([])
  const [guesses, setGuesses] = useState(3)
  const [score, setScore] = useState(0)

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
    setLetters(worldletters)

    console.log("categ: "+category+" words: "+word)
    console.log(worldletters)
    setPag(stages[1].pag)
  }

  const verifyLetter = (letter) => {
    let letterNormalized = letter.toLowerCase()
    
    if(guessedLetters.includes(letterNormalized) || wrongLetters.includes(letterNormalized)){
      return;
    }

    if(letters.includes(letterNormalized)){
      setGuessedLetters((actualLettregusses) => [...actualLettregusses, letterNormalized])
    }else{
      setWrongLetters((actualLettrewrong) => [...actualLettrewrong, letterNormalized])
    }
    
  }
    
  const retry = () => {
    setPag(stages[0].pag)
  }

  return (
    <div className='app'>

      {pags === "start" && <StartScreen  startGame={startGame} />}
      {pags === "ingame" && <Game 
        verifyLetter={verifyLetter} 
        pickedCategory={pickedCategory}
        pickedWords={pickedWords}
        letters={letters}
        guessedLetters={guessedLetters} 
        wrongLetters={wrongLetters}
        guesses={guesses}
        score={score}

      />}
      {pags === "overgame" && <OverGame retry={retry} />}
    </div>
  )
}

export default App
