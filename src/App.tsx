import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import MuseumList from './feature/museum-list/MuseumList'
import MuseumDetail from './feature/museum-detail/MuseumDetail'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MuseumList/>} />
        <Route path="/detail/:id" element={<MuseumDetail/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
