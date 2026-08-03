
import React from 'react'
import "./Game.css"
import { useState } from 'react'
import { useRef } from 'react'

const Game = ({verifyLetter, pickedCategory, pickedWords, letters, guessedLetters, wrongLetters, guesses, score}) => {
  //states da pagina
  const [letter, setLetter] = useState("")
  const letterInputRef = useRef(null)

  //lidando com o envio dos dados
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
        {/* logica de atribuição e renderização do valor no Jogo */}
          {letters.map((letter,i) => ( 
            guessedLetters.includes(letter) ? (
              <span key={i} className="letter">{letter}</span>
            ) : (
              <span key={i} className="blankSquare"></span>
            )
          ))}
      </div>

      <div className="letterconteiner">
        {/* interração principal do usuario - */}
        <form onSubmit={handleSubmit}>
          <input type="text" 
          name="letter"  
          maxLength="1"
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
        
        {wrongLetters.map((letter, i) => (
          <span key={i}>{letter}, </span>
        ))}
      </div>
    </div>

  )
}

export default Game