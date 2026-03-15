import express from 'express';
import cors from 'cors';
import db from './database.js';
import axios from 'axios';

const app = express();
app.use(cors());

// Serve arquivos estáticos (frontend)
import path from 'path';
const __dirname = path.resolve();
app.use(express.static(__dirname));
app.get('/cep/:numero', async (req, res) => {

    try {
        const { numero } = req.params
        const cepClean = numero.replace(/\D/g,'');

        const buscaNoBanco = await db('enderecos').where({ cep: cepClean }).first()

        if (buscaNoBanco) {
            console.log("Endereço encontra no banco de dados!")
            return res.json(buscaNoBanco)
        }

        const response = await axios.get(`https://viacep.com.br/ws/${cepClean}/json/`)
        const data = response.data

        if (data.erro) {
            console.log("CEP não encontrado na API!"+ data.erro)
            return res.status(404).json({ error: 'CEP não encontrado' })
        }

        await db('enderecos').insert({
            cep: data.cep.replace(/\D/g,''),
            logradouro: data.logradouro,
            bairro: data.bairro,
            localidade: data.localidade,
            uf: data.uf
        })

        console.log("Endereço encontrado na API e salvo no banco de dados!")
        return res.json(data)
    } catch (error) {
        console.log("ERRO NO SERVIDOR:", error.message);
        res.status(500).json({ error: "Erro interno do servidor" })
    }
})

app.listen(3000, () => { console.log('Servidor rodando na porta 3000') })

