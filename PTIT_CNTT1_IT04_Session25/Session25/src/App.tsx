import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Component/Ex1/Home'
import About from './Component/Ex1/About'
import Contact from './Component/Ex1/Contact'
import ContactEx2 from './Component/Ex2/ContactEx2'
import Login from './Component/Ex3/Login'
import Register from './Component/Ex4/Register'
import NotFound from './Component/Ex5/NotFound'
import ProductEx6 from './Component/Ex6/ProductEx6'
import DetailEx6 from './Component/Ex6/DetailEx6'
import HomeEx6 from './Component/Ex6/HomeEx6'
import HeaderEx6 from './Component/Ex6/Header'

import CustomLink from './Component/Ex7/CustomLink'
import Homepage from './Component/Ex7/Homepage'

import ListUser from './Component/Ex8/ListUser'
import UserDetail from './Component/Ex8/UserDetail'

function App() {

  return (
    <>
    <HeaderEx6></HeaderEx6>
    <CustomLink></CustomLink>
      <Routes>
        
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>

        <Route path='/contactEx2' element={<ContactEx2/>}></Route>

        <Route path='/login' element={<Login />} />

        <Route path='/register' element={<Register/>}></Route>

        <Route path='/notfound' element={<NotFound/>}></Route>
     </Routes>

        <Routes>
        <Route path="/home" element={<HomeEx6 />} />
        <Route path="/product" element={<ProductEx6 />} />
        <Route path="/detail" element={<DetailEx6 />} />
        </Routes> 

        <Routes>
        <Route path='/home-page' element={<Homepage></Homepage>}></Route>
        <Route path='*' element={<NotFound></NotFound>}></Route>
            </Routes> 

            <Routes>
        <Route path='/list-user' element={<ListUser></ListUser>}></Route>
        <Route path='/user/:id' element={<UserDetail></UserDetail>}></Route>
        </Routes>
 
    </>
  )
}

export default App
