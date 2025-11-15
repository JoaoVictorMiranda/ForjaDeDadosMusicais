import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'
import criarRotas from './rotas.js';

dotenv.config()
const api = express()

api.use(express.json());
api.use(cors());

criarRotas(api)



const PORT = process.env.PORT
api.listen(PORT, () => console.log(`Sucess, port: ${PORT}`))

