
import React from 'react'
import "./Game.css"
import { useState } from 'react'
import { useRef } from 'react'

const Game = ({verifyLetter, pickedCategory, pickedWords, letters, guessedLetters, wrongLetters, guesses, score}) => {
  const [letter, setLetter] = useState("")
  const letterInputRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()

    verifyLetter(letter)

    setLetter("")
    letterInputRef.current.focus()
    
  }

  return (
    <div className='game'>
      
      <p className="points">
        pontuaçao: <span className="point">{score}</span>
      </p>
      
      <h2>Adivinhe a palavra!</h2>
      <h3>Dica: <span className="dica">{pickedCategory}</span></h3>
      <p>voce tem: <span>{guesses}</span> chances</p>

      <div className="wordsContainer">
          {letters.map((letter,i) => ( 
            guessedLetters.includes(letter) ? (
              <span key={i} className="letter">{letter}</span>
            ) : (
              <span key={i} className="blankSquare"></span>
            )
          ))}
      </div>

      <div className="letterconteiner">
        <form onSubmit={handleSubmit}>
          <input type="text" 
          name="letter" 
          placeholder='?' 
          maxLength={1} 
          required 
          onChange={(e) => setLetter(e.target.value)} 
          value={letter}
          ref={letterInputRef}
          />
          <button>Apostar</button>
        
        </form>
      </div> 

      <div className="tentativas">
        <p>Letras erradas:</p>
        
        {wrongLetters}
      </div>
    </div>

  )
}

export default Game