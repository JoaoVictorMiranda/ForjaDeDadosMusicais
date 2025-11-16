import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/home'
import MusicaDetalhes from './pages/musicaDetalhes'


const Navegar = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/musica' element={<MusicaDetalhes />}/>
            </Routes>
        </BrowserRouter>
    )
}

export default Navegar