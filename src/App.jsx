import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useRecoilValue, useRecoilState } from 'recoil'
import couterAtom from './states/counterAtom'
import ComA from './components/ComA'
import themeState from './states/themeState'
function App() {
  var gs = useRecoilValue(couterAtom);
   const [theme,setTheme] = useRecoilState(themeState);
  var [value,setValue] = useRecoilState(couterAtom);  
  
  
function handleChange(){
  setValue(value+1);
  
}
function handleChange2(){
  setValue(value-1);
}

 

function doimau(){
  setTheme(theme === 'light'?'dark':'light');
  console.log(theme);
  
}
  return (
  <div style={{
    backgroundColor: theme === 'light' ? 'white' : '#121212',
    color: theme === 'light' ? 'black' : 'white',
    minHeight: '100vh'
  }}>
    <h1>{gs}</h1>
    <button onClick={handleChange}>Tang</button>
    <ComA />
    <button onClick={handleChange2}>Giam</button>
    <h1>{theme}</h1>
    <button onClick={doimau}>Switch theme</button>
  </div>
)
}

export default App
