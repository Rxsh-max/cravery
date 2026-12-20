import { Route, Routes } from "react-router-dom"
import Navbar from "./Navbar/Navbar"
import Sidebar from "./sidebar/Sidebar"
import List from "./pages/List/List"
import Orders from "./pages/Orders/Orders"
import Add from "./pages/Add/Add"
import { ToastContainer } from 'react-toastify';

const App = () => {
  const url = 'http://localhost:3000'
  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <hr/>
      <div className="app-content">
        <Sidebar/>
        <Routes>
          <Route path="/add" element = {<Add/>} />
          <Route path="/list" element = {<List/>} />
          <Route path="/orders" element = {<Orders url={url}/>} />
        </Routes>
      </div>
    </div>
  )
}

export default App
