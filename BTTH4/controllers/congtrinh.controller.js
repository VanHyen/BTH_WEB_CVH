import { congtrinhServices } from "../services/congtrinh.services.js";
import { logger } from "../config/logger.js";

export const congtrinhController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /congtrinh");
      const congtrinhs = await congtrinhServices.getAllCongtrinh();
      res.json(congtrinhs);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },
  
  getByMaCT: async (req, res) => {
    const MaCT = req.params.MaCT;
    logger.info(`Controller: GET /congtrinh/MaCT/${MaCT}`);
    try {
      const congtrinh = await congtrinhServices.getCongtrinhByMaCT(MaCT);
      res.json(congtrinh);
    } catch (err) {
      logger.error(`Controller Error: getByMaCT failed (${MaCT})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  
  getByTenCT: async (req, res) => {
    const TenCT = req.params.TenCT;
    logger.info(`Controller: GET /congtrinh/TenCT/${TenCT}`);
    try {
      const congtrinh = await congtrinhServices.getCongtrinhByTenCT(TenCT);
      res.json(congtrinh);
    } catch (err) {
      logger.error(`Controller Error: getByTenCT failed (${TenCT})`, err);
      res.status(404).json({ message: err.message });
    }
  },
  
  getByNamKCCT: async (req, res) => {
    const nam = req.params.nam;
    logger.info(`Controller: GET /congtrinh/nam/${nam}`);
    try {
      const congtrinh = await congtrinhServices.getCongtrinhByNamKC(nam);
      res.json(congtrinh);
    } catch (err) {
      logger.error(`Controller Error: getByNamKCCT failed (${nam})`, err);
      res.status(404).json({ message: err.message });
    }
  }
};