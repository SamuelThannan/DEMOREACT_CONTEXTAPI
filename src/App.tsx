
import './App.css'
import BookProvider from './contexts/BookProvider'
import Search from './components/Search/Search'

function App() {

  //Mellan start och slut på providern lägger vi alla komponenter som skall kunna komma åt det finns där
  return (
    <>
      <BookProvider>

        <Search />

      </BookProvider>
    </>
  )
}

export default App
