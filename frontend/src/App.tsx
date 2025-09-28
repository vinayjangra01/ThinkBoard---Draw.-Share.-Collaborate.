import Forms from "./components/Forms";
import { Route, Routes } from "react-router-dom";
import Room from "./pages/Room";
function App() {

  return (
    <div>
    <Routes>
      <Route path="/" element={<Forms />}/>
      <Route path="/:roomId" element={<Room />} />
    </Routes>
    </div>
  )
}

export default App
