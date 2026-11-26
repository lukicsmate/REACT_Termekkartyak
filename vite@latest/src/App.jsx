import './App.css'
import TermékKártya from './component/termékKártya'

function App() {
      const props = {
        "nev":"sátor", 
        "ar":"36000", 
        "akcio":5, 
        "keszlet":10, 
        "ertekeles":4.2 
  }

  return (
    <>
      <TermékKártya
        nev={props.nev}
        ar={props.ar}
        akcio={props.akcio}
        keszlet={props.keszlet}
        ertekeles={props.ertekeles}
      />
    </>
  )
}

export default App
