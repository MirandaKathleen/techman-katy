const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


const create = async (req, res) => {
    try {
        const { nome, email, senha, perfilId } = req.body;

     
        const existingUser = await prisma.usuario.findUnique({
            where: { email }
        });
        if (existingUser) {
            return res.status(400).json({ error: "Email já cadastrado" });
        }

        const usuario = await prisma.usuario.create({
            data: { nome, email, senha, perfilId }
        });

        return res.status(201).json(usuario);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}

const read = async (req, res) => {
    try {
        const usuarios = await prisma.usuario.findMany({
            include: { perfil: true } 
        });
        return res.json(usuarios);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const readOne = async (req, res) => {
    try {
        const usuario = await prisma.usuario.findUnique({
            where: { id: Number(req.params.id) },
            include: { perfil: true }
        });

        if (!usuario) return res.status(404).json({ error: "Usuário não encontrado" });
        return res.json(usuario);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const update = async (req, res) => {
    try {
        const { nome, email, senha, ativo, perfilId } = req.body;

        const usuario = await prisma.usuario.update({
            where: { id: Number(req.params.id) },
            data: { nome, email, senha, ativo, perfilId }
        });

        return res.status(202).json(usuario);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const remove = async (req, res) => {
    try {
        await prisma.usuario.delete({
            where: { id: Number(req.params.id) }
        });
        return res.status(204).send();
    } catch (error) {
        return res.status(404).json({ error: error.message });
    }
}

module.exports = { create, read, readOne, update, remove };
