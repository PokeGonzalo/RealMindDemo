import './App.css'

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom"

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Game from './pages/Game'
import Ranking from "./pages/Ranking"
import Profile from "./pages/Profile"

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/home"
          element={<Home />}
        />

        <Route
          path="/game"
          element={<Game />}
/>
<Route
  path="/game/:categoria"
  element={<Game />}
/>
<Route
  path="/ranking"
  element={<Ranking />}
/>
<Route
    path="/profile"
    element={<Profile />}
/>

      </Routes>

    </BrowserRouter>
  )
}

export default App