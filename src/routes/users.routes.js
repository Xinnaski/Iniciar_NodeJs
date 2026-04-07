import { Router } from "express";

const ruteros = Router();

//http://localhost:4000/users
ruteros.get('/users', (req, res) => {
    res.send('obten usuarios PAGINA RUTAS')
})

//http://localhost:4000/users/CUALQUIERCOSA
ruteros.get('/users/:userId', (req, res) => {
    const {userId} = req.params
    res.send('gET obten Id del puto usuarios: ' + userId)
})

ruteros.post('/users/:userPostid', (req, res) => {
    const {userPostid} = req.params
    res.send('POST CREANDO el puto usuarios con id: ' + userPostid)
})

ruteros.delete('/users/:delId', (req, res) => {
    const {delId} = req.params
    res.send('ELIMINAR al puto usuarios con id: ' + delId)
})

ruteros.put('/users/:id', (req, res) => {
    const {id} = req.params
    res.send('PUT ACTUALIZAR el puto usuarios con vlaor id' + id)
})


export default ruteros;