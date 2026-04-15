import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import {arabic2bumblor} from "./BumblorArabicConverter.ts";

function App() {
  const [a2bconversion, setA2bconversion] = useState('')

  const handlePromptArabic = () => {
    const input: string | null = window.prompt('Enter an Arabic number')
    if (input !== null) {
      const userInput = Number(input)
      const converted = arabic2bumblor(userInput)

      setA2bconversion('The conversion for Arabic Number ' +
          userInput + ' is the Bumblor number ' + converted)
    }
  }
  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
          <h1>Assignment 4</h1>
          <h2>Pair Programming and Test-Driven Development</h2>

        <button className="converter" onClick={handlePromptArabic}>Arabic to Bumblor</button>
      </section>

      <div>
        {a2bconversion}
      </div>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
