const db = require('../config/db');

class UsoiaModel {
    static async findAll() {
        const [rows] = await db.query('SELECT * FROM usoia');
        return rows;
    }
    static async findById(id) {
        const [rows] = await db.query('SELECT * FROM usoia WHERE id = ?', [id]);
        return rows[0];
    }
    static async create(data) {
        const { usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana } = data;
        const [result] = await db.query('INSERT INTO usoia (usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana) VALUES (?, ?, ?, ?, ?, ?, ?)', [usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana]);
        return { id: result.insertId, ...data };
    }
    static async update(id, data) {
        const { usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana } = data;
        await db.query('UPDATE usoia SET usuarioId = ?, sistema = ?, tipo = ?, finalidade = ?, tecnologia = ?, nivelRisco = ?, revisaoHumana = ? WHERE id = ?', [usuarioId, sistema, tipo, finalidade, tecnologia, nivelRisco, revisaoHumana, id]);
        return { id: id, ...data };
    }
    static async delete(id) {
        await db.query('DELETE FROM usoia WHERE id = ?', [id]);
    }
}

module.exports = UsoiaModel;
