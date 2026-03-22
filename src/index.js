import express from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import { randomUUID } from 'crypto';
import { pets } from './dados.js';
import { validarDadosPet } from './middlewares.js';

dotenv.config();

const api = express();
api.use(express.json());
api.use(cors());

const porta = process.env.PORT;
api.listen(porta, () => {
    console.log(`Servidor ON | Porta: ${porta}`);

})
//Rota GET para listar todos os Pets.
api.get("/pets", (req, res) => {
    try {
        let dados = pets;
        res.status(200).send({
            ok: true,
            mensagem: "Sucesso",
            dados: dados
        })
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }
});

// Rota POST para criar um novo Pet.
api.post("/pets",[validarDadosPet], (req, res) => {
    try {
        const body = req.body;

        const newPet = {
            id: randomUUID(),
            nome: body.nome,
            raca: body.raca,
            idade: body.idade,
            nomeTutor: body.nomeTutor
        }

        pets.push(newPet);
        const dados = pets;

        res.status(201).send({
            ok: true,
            mensagem: "Criado com Sucesso!",
            dados: pets
        })
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }

});

// c. Rota GET para obter um Pet por ID.
api.get("/pets/:id", (req, res) => {

    try {

        const { id } = req.params;

        const pet = pets.find((item) => item.id == id);

        if (!pet) {
            return res.status(404).send({
                ok: false,
                mensagem: "Não Encontrado"
            })
        }
        res.status(200).send({
            ok: true,
            mensagem: "Encontrado com sucesso",
            dados: pet
        })
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }

});

// Rota PUT para atualizar as informações de um Pet.
api.put("/pets/:id",[validarDadosPet], (req, res) => {

    try {
        const { id } = req.params;

        const petIndex = pets.findIndex((item) => item.id === id);

        if (petIndex < 0) {
            return res.status(404).send({
                ok: false,
                mensagem: "Pet não encontrado"
            })
        }
        const body = req.body;
        const petAtualizado = {
            id: id,
            nome: body.nome,
            raca: body.raca,
            idade: body.idade,
            nomeTutor: body.nomeTutor
        }

        pets[petIndex] = petAtualizado;

        res.status(200).send({
            ok: true,
            mensagem: "Pet Atualizado com Sucesso!",
            dados: petAtualizado
        })
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }

});

//Rota DELETE para excluir um Pet.
api.delete("/pets/:id", (req, res) => {
    try {
        const { id } = req.params;

        const petIndex = pets.findIndex(item => item.id === id);

        if (petIndex === -1) {
            return res.status(404).send({
                ok: false,
                mensagem: "Recurso não Encontrado"
            })
        }

        pets.splice(petIndex, 1);

        res.status(200).send({
            ok: true,
            mensagem: "Deletado com sucesso"
        })

    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }

});