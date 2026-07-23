import { useState, useCallback, useEffect } from 'react'

import './App.css'
import {Words} from "./data/Words"
import StartScreen from './components/StartScreen'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='app'>
      <StartScreen/>
    </div>
  )
}

export default App
