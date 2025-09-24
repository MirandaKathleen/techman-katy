const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();


const create = async (req, res) => {
    try {
        const perfil = await prisma.perfil.create({
            data: req.body 
        });
        return res.status(201).json(perfil);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const read = async (req, res) => {
    try {
        const perfis = await prisma.perfil.findMany();
        return res.json(perfis);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const readOne = async (req, res) => {
    try {
        const perfil = await prisma.perfil.findUnique({
            where: {
                id: Number(req.params.id)
            }
        });
        if (!perfil) return res.status(404).json({ error: "Perfil não encontrado" });
        return res.json(perfil);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const update = async (req, res) => {
    try {
        const perfil = await prisma.perfil.update({
            where: {
                id: Number(req.params.id)
            },
            data: req.body
        });
        return res.status(202).json(perfil);
    } catch (error) {
        return res.status(400).json({ error: error.message });
    }
}


const remove = async (req, res) => {
    try {
        await prisma.perfil.delete({
            where: {
                id: Number(req.params.id)
            }
        });
        return res.status(204).send();
    } catch (error) {
        return res.status(404).json({ error: error.message });
    }
}

module.exports = { create, read, readOne, update, remove };
