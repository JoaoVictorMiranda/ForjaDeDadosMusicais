import * as repo from '../repository/musicasRepository.js'

import { Router } from 'express'

const endpoints = Router();

endpoints.get('/musica', async (req, res) => {
    try {
        const musicas = await repo.listarMusicas();
        res.status(200).send({
            musicas: musicas
        })
    } catch (error) {
        res.status(400).send({
            error: error
        })
    }
})


endpoints.get('/musica/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const musica = await repo.buscarMusica(id);
        res.status(200).send({
            musica
        })
    } catch (error) {
        res.status(400).send(error)
    }
})


export default endpoints;