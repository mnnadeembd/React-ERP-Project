import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserList from './pages/users/UserList'
import UserEdit from './pages/users/UserEdit'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/users" element={<UserList />} />
          <Route path="/users/edit/:id" element={<UserEdit />} />
          
         
        </Routes>
      
      
      </BrowserRouter>
    </>
  )
}

export default App