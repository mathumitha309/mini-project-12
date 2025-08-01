import React from 'react'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import {BookProvider} from './Context/BookContext'
import Home from './Pages/Home'
import AddBook from './Pages/AddBook'
import EditBook from './Pages/EditBook'
import ViewBook from './Pages/ViewBook'
import NavigationBar from './Components/Navbar'

function App() {
  return (
   <BookProvider>
    <Router>
      <NavigationBar/>
      <div className='container mt-4'>
        <Routes>
          <Route exact path='/' element={<Home/>}/>
          <Route  path='/add' element={<AddBook/>}/>
           <Route  path='/edit/:id' element={<EditBook/>}/>
          <Route  path='/view/:id' element={<ViewBook/>}/>
         
        </Routes>
      </div>
    </Router>
   </BookProvider>
  )
}

export default App
