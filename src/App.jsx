import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { YouTubeForm } from './components/YouTubeForm'
import { OurForm } from './components/OurForm'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      {/* <YouTubeForm/> */}
      <OurForm/>
    </div>
  )
}

export default App
