import { connection } from "./connection.js";

export async function listarMusicas() {
    const comando = `
    SELECT 
    id_musica,
    nm_musica,
    nm_artistas,
    nm_genero
    FROM tb_musicas;
    `;
    try {
        const [info] = await connection.query(comando)
        return info
    } catch (error) {
        return error
    }
}


export async function buscarMusica(idMusica) {
    const comando = `
    SELECT 
    * 
    FROM tb_musicas
    WHERE id_musica = ?
    `;
    try {
        const [info] = await connection.query(comando, [idMusica]);
        return info
    } catch (error) {
        return error
    }

}