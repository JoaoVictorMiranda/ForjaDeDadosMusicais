import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom';
import api from '../../api';

import './index.scss'

const MusicaDetalhes = () => {
    const [musica, setMusica] = useState([]);
    const location = useLocation();
    const id = location.state?.id;

    async function buscarMusica(id) {
        try {
            const res = await api.get(`/musica/${id}`);
            setMusica(res.data[0])
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        if (id) buscarMusica(id);
    }, [id])

    return (
        <div className="music-card">
            <h1>{musica.nm_musica}</h1>

            <p className="artist">Artista: <span>{musica.nm_artistas}</span></p>
            <p className="album">Álbum: <span>{musica.nm_album}</span></p>
            <p className="genre">Gênero: <span>{musica.nm_genero}</span></p>

            <div className="stats">
                <p className="pop">Popularidade: <span>{musica.nr_popularidade}</span></p>
                <p className="dance">Dançabilidade: <span>{musica.vl_dancabilidade}</span></p>
                <p className="instr">Instrumentabilidade: <span>{musica.vl_instrumentabilidade}</span></p>
            </div>

            <p className="date">Data de Cadastro: <span>{musica.dt_cadastro}</span></p>
            <p className="active">Ativo: <span>{musica.bt_ativo ? 'Sim' : 'Não'}</span></p>
        </div>
    )
}

export default MusicaDetalhes
