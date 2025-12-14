import { pool as db } from '../config/database.js';

class GiaBanRepository {
    async getHistoryByMaHang(maHang) {
        const query = 'SELECT * FROM GiaBan WHERE MaHang = ? ORDER BY NgayBD DESC';
        const [rows] = await db.query(query, [maHang]);
        return rows;
    }

    async getCurrentPrice(maHang) {
        const query = `
            SELECT * FROM GiaBan 
            WHERE MaHang = ? 
            AND NgayBD <= CURDATE() 
            AND (NgayKT IS NULL OR NgayKT >= CURDATE())
            ORDER BY NgayBD DESC LIMIT 1`;
        const [rows] = await db.query(query, [maHang]);
        return rows[0];
    }

    async create(data) {
        // Lưu ý: Nếu database cột MaGB là Auto Increment thì bỏ MaGB ở đây đi
        const { MaHang, Gia, DVTinh, NgayBD, NgayKT } = data;
        await db.query(
            'INSERT INTO GiaBan (MaHang, Gia, DVTinh, NgayBD, NgayKT) VALUES (?, ?, ?, ?, ?)',
            [MaHang, Gia, DVTinh, NgayBD, NgayKT]
        );
        return data;
    }

    async update(id, data) {
        const { Gia, NgayBD, NgayKT } = data;
        await db.query(
            'UPDATE GiaBan SET Gia = ?, NgayBD = ?, NgayKT = ? WHERE MaGB = ?',
            [Gia, NgayBD, NgayKT, id]
        );
        return { MaGB: id, ...data };
    }

    async delete(id) {
        await db.query('DELETE FROM GiaBan WHERE MaGB = ?', [id]);
        return true;
    }
}

export default new GiaBanRepository(); // <-- QUAN TRỌNG: export default