import React from 'react'
import './CardMusica.scss'


const CardMusica = ({ musica }) => {
    return (
        <div className='CardMusica'>
            <p>{musica.id_musica}</p>
            <h2> Musica: {musica.nm_musica}</h2>
            <br />
            <h3> Artista: {musica.nm_artistas}</h3>
            <br />
            <h3> Genero: {musica.nm_genero}</h3>
        </div>
    )
}

export default CardMusica