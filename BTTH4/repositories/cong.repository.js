import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const congRepository = {
  getAll: async () => {
    logger.info("Repository: Fetching all congs");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Cong");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  create: async ({ MaCT, MaNV, SLNgayCong }) => {
    logger.info(`Repository: Assigning nhanvien ${MaNV} to project ${MaCT}`);
    try {
      const db = await pool;
      await db.query(
        "INSERT INTO Cong (MaCT, MaNV, SLNgayCong) VALUES (?, ?, ?)",
        [MaCT, MaNV, SLNgayCong]
      );
      return { MaCT, MaNV, SLNgayCong };
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },
update: async (MaCT, MaNV, { SLNgayCong }) => {
  logger.info(`Repository: Updating work days for NV ${MaNV} at CT ${MaCT}`);
  try {
    const db = await pool;
    await db.query(
      "UPDATE Cong SET SLNgayCong = ? WHERE MaCT = ? AND MaNV = ?",
      [SLNgayCong, MaCT, MaNV]
    );
    return { MaCT, MaNV, SLNgayCong };
  } catch (err) {
    logger.error("Repository Error: update failed", err);
    throw err;
  }
}
};
