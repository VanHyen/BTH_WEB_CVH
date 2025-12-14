import { pool as db } from '../config/database.js';

class LoaiHangRepository {
    async getAll() {
        const [rows] = await db.query('SELECT * FROM LoaiHang');
        return rows;
    }

    async getById(id) {
        const [rows] = await db.query('SELECT * FROM LoaiHang WHERE MaLoai = ?', [id]);
        return rows[0];
    }

    async create(data) {
        const { MaLoai, TenLoai, MoTa } = data;
        await db.query('INSERT INTO LoaiHang (MaLoai, TenLoai, MoTa) VALUES (?, ?, ?)', 
        [MaLoai, TenLoai, MoTa]);
        return data;
    }

    async update(id, data) {
        const { TenLoai, MoTa } = data;
        await db.query('UPDATE LoaiHang SET TenLoai = ?, MoTa = ? WHERE MaLoai = ?', 
        [TenLoai, MoTa, id]);
        return this.getById(id);
    }

    async delete(id) {
        await db.query('DELETE FROM LoaiHang WHERE MaLoai = ?', [id]);
        return true;
    }
}

module.exports = new LoaiHangRepository();