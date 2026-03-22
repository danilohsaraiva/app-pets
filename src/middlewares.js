import { pets } from './dados.js'

export const validarDadosPet = (req, res, next) => {
    try {

        const nomesCampos = ["nome", "idade", "raca", "nomeTutor"]

        const camposInvalidos = nomesCampos.filter(campo => !req.body[campo])

        if (camposInvalidos.length > 0) {
            return res.status(400).send({
                ok: false,
                mensagem: `Campo(s): ${camposInvalidos} está(ão) ausente(s)/inválido(s)`
            })
        }
        next()
    } catch (error) {
        res.status(500).send({
            ok: false,
            mensagem: error.toString()
        })
    }
}