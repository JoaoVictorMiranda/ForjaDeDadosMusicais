import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api.js'
import CardMusica from '../../components/cardMusica/CardMusica.jsx'

const Home = () => {
    const [musicas, setMusicas] = useState([]);
    const navigate = useNavigate()

    async function listarMusicas() {
        try {
            const res = await api.get('/musica');
            setMusicas(res.data)
        } catch (error) {
            console.log("Deu algo errado")
        }
    }
    useEffect(() => {
        listarMusicas()
    }, [])


    return (
        <div>
            <h1>BEM VINDO A MUSICAS</h1>

            {/* BUSCANDO AS MUSICAS DA API */}

            {(musicas.map(musica =>
                <div key={musica.id_musica} onClick={() => navigate('/musica', { state: { id: musica.id_musica } })}>
                    <CardMusica musica={musica} />
                </div>
            ))}

        </div>
    )
}

export default Home