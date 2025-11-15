import musicasController from './controller/musicasController.js'



export default function criarRotas(api) {

    api.use(musicasController)

}