const express = require('express');
const routes = express.Router();

const Perfil = require('./controllers/perfil');
const Usuario = require('./controllers/usuario');
const Equipamento = require('./controllers/equipamentos');
const Comentario = require('./controllers/comentario');

routes.get('/', (req, res) => {
  return res.json({ titulo: 'API Manutenção de Equipamentos' });
});

routes.post('/perfil', Perfil.create);
routes.get('/perfil', Perfil.read);
routes.get('/perfil/:id', Perfil.readOne);
routes.patch('/perfil/:id', Perfil.update);
routes.delete('/perfil/:id', Perfil.remove);


routes.post('/usuario', Usuario.create);
routes.get('/usuario', Usuario.read);
routes.get('/usuario/:id', Usuario.readOne);
routes.patch('/usuario/:id', Usuario.update);
routes.delete('/usuario/:id', Usuario.remove);


routes.post('/equipamento', Equipamento.create);
routes.get('/equipamento', Equipamento.read);
routes.get('/equipamento/:id', Equipamento.readOne);
routes.patch('/equipamento/:id', Equipamento.update);
routes.delete('/equipamento/:id', Equipamento.remove);


routes.post('/comentario', Comentario.create);
routes.get('/comentario', Comentario.read);
routes.get('/comentario/:id', Comentario.readOne);
routes.patch('/comentario/:id', Comentario.update);
routes.delete('/comentario/:id', Comentario.remove);

module.exports = routes;
