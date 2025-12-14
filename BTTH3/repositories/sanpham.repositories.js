import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const sanphamRepository = {
  // 1. Lấy tất cả (kèm tên danh mục)
  getAll: async () => {
    logger.info("Repository: Fetching all sanphams with category name");
    try {
      const db = await pool;
      // SỬA: dm.Ten -> dm.TenDanhMuc, JOIN qua MaDanhMuc
      const query = `
        SELECT sp.*, dm.TenDanhMuc as TenDanhMuc 
        FROM SanPham sp 
        LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
      `;
      const [rows] = await db.query(query);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  // 2. Lấy chi tiết theo ID
  getById: async (id) => {
    logger.info(`Repository: Fetching sanpham by ID: ${id}`);
    try {
      const db = await pool;
      // SỬA: dm.Ten -> dm.TenDanhMuc, JOIN qua MaDanhMuc
      const query = `
        SELECT sp.*, dm.TenDanhMuc as TenDanhMuc 
        FROM SanPham sp 
        LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
        WHERE sp.Ma = ?
      `;
      const [rows] = await db.query(query, [id]);
      return rows[0]; 
    } catch (err) {
      logger.error(`Repository Error: getById failed for ID ${id}`, err);
      throw err;
    }
  },

  // 4. Lấy theo Danh Mục
  getByCategoryId: async (maDanhMuc) => {
    logger.info(`Repository: Fetching sanphams for Category ID: ${maDanhMuc}`);
    try {
      const db = await pool;
      // SỬA: dm.Ten -> dm.TenDanhMuc, JOIN qua MaDanhMuc
      const query = `
        SELECT sp.*, dm.TenDanhMuc as TenDanhMuc 
        FROM SanPham sp 
        LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
        WHERE sp.MaDanhMuc = ?
      `;
      const [rows] = await db.query(query, [maDanhMuc]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: getByCategoryId failed for Category ${maDanhMuc}`, err);
      throw err;
    }
  },

  // 5. Thêm mới
  create: async (data) => {
    logger.info("Repository: Creating new sanpham", data);
    try {
      const db = await pool;
      // Database của bạn cột tên là 'Ten'
      const query = `INSERT INTO SanPham (Ma, Ten, DonGia, MaDanhMuc) VALUES (?, ?, ?, ?)`;
      const [result] = await db.query(query, [data.Ma, data.Ten, data.DonGia, data.MaDanhMuc]);
      return result;
    } catch (err) {
      logger.error("Repository Error: create sanpham failed", err);
      throw err;
    }
  },

  // 6. Cập nhật
  update: async (id, data) => {
    logger.info(`Repository: Updating sanpham ID: ${id}`, data);
    try {
      const db = await pool;
      // Database của bạn cột tên là 'Ten'
      const query = `UPDATE SanPham SET Ten = ?, DonGia = ?, MaDanhMuc = ? WHERE Ma = ?`;
      const [result] = await db.query(query, [data.Ten, data.DonGia, data.MaDanhMuc, id]);
      return result;
    } catch (err) {
      logger.error(`Repository Error: update sanpham failed for ID ${id}`, err);
      throw err;
    }
  },

  // 7. Xóa
  delete: async (id) => {
    logger.info(`Repository: Deleting sanpham ID: ${id}`);
    try {
      const db = await pool;
      const query = `DELETE FROM SanPham WHERE Ma = ?`;
      const [result] = await db.query(query, [id]);
      return result;
    } catch (err) {
      logger.error(`Repository Error: delete sanpham failed for ID ${id}`, err);
      throw err;
    }
  },

  // 8. Tìm kiếm
  searchByName: async (keyword) => {
    logger.info(`Repository: Searching sanpham with keyword: ${keyword}`);
    try {
      const db = await pool;
      // SỬA: dm.Ten -> dm.TenDanhMuc
      const query = `
        SELECT sp.*, dm.TenDanhMuc as TenDanhMuc 
        FROM SanPham sp 
        LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
        WHERE sp.Ten LIKE ?
      `;
      const [rows] = await db.query(query, [`%${keyword}%`]);
      return rows;
    } catch (err) {
      logger.error(`Repository Error: searchByName failed for keyword ${keyword}`, err);
      throw err;
    }
  },

  // 9. Phân trang
  getAllPaging: async (limit, offset, sortField, sortType) => {
    try {
      const db = await pool;
      // Map tên trường sort từ frontend sang tên cột DB nếu cần
      // Ví dụ: sortField đang là 'DonGia' (khớp DB), nếu là 'Ten' (khớp DB)
      
      const query = `
        SELECT sp.*, dm.TenDanhMuc as TenDanhMuc 
        FROM SanPham sp 
        LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
        ORDER BY ${sortField} ${sortType}
        LIMIT ? OFFSET ?
      `;
      const [rows] = await db.query(query, [limit, offset]);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAllPaging failed", err);
      throw err;
    }
  },

  // 10. Thống kê
  getStats: async () => {
    logger.info("Repository: Getting stats product by category");
    try {
      const db = await pool;
      // SỬA: Group by dm.MaDanhMuc và dm.TenDanhMuc
      const query = `
        SELECT dm.MaDanhMuc, dm.TenDanhMuc, COUNT(sp.Ma) as SoLuong
        FROM DanhMuc dm
        LEFT JOIN SanPham sp ON dm.MaDanhMuc = sp.MaDanhMuc
        GROUP BY dm.MaDanhMuc, dm.TenDanhMuc
      `;
      const [rows] = await db.query(query);
      return rows;
    } catch (err) {
      logger.error("Repository Error: getStats failed", err);
      throw err;
    }
  }
};