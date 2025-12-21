import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const congtrinhRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all congtrinhs"); 
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },
  
  getByMaCT: async (MaCT) => {
    logger.info(`Repository: Fetching congtrinh with MaCT ${MaCT}`); 
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh WHERE MaCT = ?", [MaCT]);
      return rows[0]; // Trả về 1 đối tượng duy nhất
    } catch (err) {
      logger.error(`Repository Error: getByMaCT failed for MaCT ${MaCT}`, err); 
      throw err;
    }
  },
  
  getByTenCT: async (TenCT) => {
    logger.info(`Repository: Fetching congtrinh with TenCT ${TenCT}`); 
    try {
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Congtrinh WHERE TenCT LIKE ?", [`%${TenCT}%`]); 
        return rows;
    } catch (err) { 
        logger.error(`Repository Error: getByTenCT failed for ${TenCT}`, err); 
        throw err;
    }
  },
  
  getByNgayKCNam: async (nam) => {
    logger.info(`Repository: Fetching congtrinh with nam ${nam}`); 
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Congtrinh WHERE YEAR(NgayKC) = ?", [nam]);
      return rows;
    } catch (err) { 
      logger.error(`Repository Error: getByNgayKCNam failed for ${nam}`, err); 
      throw err;
    }
  }
};