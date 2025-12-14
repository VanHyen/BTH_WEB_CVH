import { pool as db } from '../config/database.js';

class HangHoaRepository {
    async getAll() {
        const [rows] = await db.query('SELECT * FROM HangHoa');
        return rows;
    }

    async getById(id) {
        const [rows] = await db.query('SELECT * FROM HangHoa WHERE MaHang = ?', [id]);
        return rows[0];
    }

    async getByMaLoai(maLoai) {
        const [rows] = await db.query('SELECT * FROM HangHoa WHERE MaLoai = ?', [maLoai]);
        return rows;
    }

    async getByTenLoai(tenLoaiKeyword) {
        const query = `
            SELECT h.*, l.TenLoai 
            FROM HangHoa h 
            JOIN LoaiHang l ON h.MaLoai = l.MaLoai 
            WHERE l.TenLoai LIKE ?`;
        const [rows] = await db.query(query, [`%${tenLoaiKeyword}%`]);
        return rows;
    }

    async getLowStock() {
        const [rows] = await db.query('SELECT * FROM HangHoa WHERE SoLuongCon < 5');
        return rows;
    }

    async getByPriceRange(min, max) {
        const query = `
            SELECT h.*, g.Gia 
            FROM HangHoa h
            JOIN GiaBan g ON h.MaHang = g.MaHang
            WHERE g.Gia BETWEEN ? AND ?
            AND g.NgayBD <= CURDATE() 
            AND (g.NgayKT IS NULL OR g.NgayKT >= CURDATE())`;
        const [rows] = await db.query(query, [min, max]);
        return rows;
    }

    async getDetailWithPrice(id) {
        const query = `
            SELECT h.*, g.Gia, g.DVTinh 
            FROM HangHoa h
            LEFT JOIN GiaBan g ON h.MaHang = g.MaHang 
                AND g.NgayBD <= CURDATE() 
                AND (g.NgayKT IS NULL OR g.NgayKT >= CURDATE())
            WHERE h.MaHang = ?`;
        const [rows] = await db.query(query, [id]);
        return rows[0];
    }

    async create(data) {
        const { MaHang, MaLoai, TenHang, SoLuong, SoLuongCon } = data;
        await db.query(
            'INSERT INTO HangHoa (MaHang, MaLoai, TenHang, SoLuong, SoLuongCon) VALUES (?, ?, ?, ?, ?)',
            [MaHang, MaLoai, TenHang, SoLuong, SoLuongCon]
        );
        return data;
    }

    async update(id, data) {
        const { TenHang, SoLuong, SoLuongCon, MaLoai } = data;
        await db.query(
            'UPDATE HangHoa SET TenHang = ?, SoLuong = ?, SoLuongCon = ?, MaLoai = ? WHERE MaHang = ?',
            [TenHang, SoLuong, SoLuongCon, MaLoai, id]
        );
        return this.getById(id);
    }

    async delete(id) {
        await db.query('DELETE FROM HangHoa WHERE MaHang = ?', [id]);
        return true;
    }
}

export default new HangHoaRepository(); // <-- Thay đổi quan trọng