import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const nhanvienRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all nhanviens with PhongBan");
    try {
      const db = await pool;
      // Câu 1: Lấy danh sách kèm phòng ban
      const query = `
        SELECT nv.*, pb.TenPB 
        FROM Nhanvien nv 
        LEFT JOIN Phongban pb ON nv.MaPB = pb.MaPB`;
      const [rows] = await db.query(query);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  getByMaNV: async (MaNV) => {
    logger.info(`Repository: Fetching user with MaNV ${MaNV}`);
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Nhanvien WHERE MaNV = ?", [MaNV]);
      return rows[0];
    } catch (err) {
      logger.error(`Repository Error: getByMaNV failed for ${MaNV}`, err);
      throw err;
    }
  },

  getByMaPB: async (MaPB) => {
    logger.info(`Repository: Fetching nhanvien with MaPB ${MaPB}`);
    try {
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Nhanvien WHERE MaPB = ?", [MaPB]);
        return rows;
    } catch(err) {
        logger.error(`Repository Error: getByMaPB failed for ${MaPB}`, err);
        throw err;
    }
  },

  getNgayCongByMaNV: async (MaNV) => {
    logger.info(`Repository: Thống kê ngày công cho MaNV ${MaNV}`);
    try {
      const db = await pool;
      const query = `
        SELECT nv.MaNV, nv.HoTen, SUM(c.SLNgayCong) as TongNgayCong
        FROM Nhanvien nv 
        LEFT JOIN Cong c ON nv.MaNV = c.MaNV
        WHERE nv.MaNV = ?
        GROUP BY nv.MaNV, nv.HoTen`;
      const [rows] = await db.query(query, [MaNV]);
      return rows[0];
    } catch (err) {
      logger.error("Repository Error: getNgayCongByMaNV failed", err);
      throw err;
    }
  },

  create: async ({ MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB }) => {
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Nhanvien (MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB) VALUES (?, ?, ?, ?, ?, ?)",
        [MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB]
      );
      return { MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },

  update: async (MaNV, { HoTen, NgaySinh, Phai, DiaChi, MaPB }) => {
    try {
      const db = await pool;
      await db.query(
        "UPDATE Nhanvien SET HoTen = ?, NgaySinh = ?, Phai = ?, DiaChi = ?, MaPB = ? WHERE MaNV = ?",
        [HoTen, NgaySinh, Phai, DiaChi, MaPB, MaNV]
      );
      return { MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB };
    } catch (err) {
      logger.error(`Repository Error: update failed for MaNV ${MaNV}`, err);
      throw err;
    }
  },

  delete: async (MaNV) => {
    try {
      const db = await pool;
      await db.query("DELETE FROM Nhanvien WHERE MaNV = ?", [MaNV]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for MaNV ${MaNV}`, err);
      throw err;
    }
  },
};