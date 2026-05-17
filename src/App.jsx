import {format} from 'date-fns';
import './App.css'

function App() {
  // SNAPSHOT OF THE EXACT CURRENT MOMENT IN TIME
  const now = new Date();

  // USING TOKENS
  const formattedDateTime= format(now, 'eeee, MMMM dd, yyyy - h:mm:ss a');
  return (
    <div className="App">
      <h1>Productivity Dashboard Clock</h1>
      <p>Current Date and Time: {formattedDateTime}</p>
    </div>
  )
}

export default App
