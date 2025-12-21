import { CreateNhanvienDTO } from "../dtos/nhanviens/create.nhanvien.dto.js";
import { UpdateNhanvienDTO } from "../dtos/nhanviens/update.nhanvien.dto.js";
import { nhanvienServices } from "../services/nhanvien.services.js";
import { validateCreateNhanvien } from "../validators/nhanviens/create.nhanvien.validator.js";
import { validateUpdateNhanvien } from "../validators/nhanviens/update.nhanvien.validator.js";
import { logger } from "../config/logger.js";

export const nhanvienController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /nhanvien");
      const nhanvien = await nhanvienServices.getAll();
      res.json(nhanvien);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  getByMaNV: async (req, res) => {
    const MaNV = req.params.MaNV;
    try {
      const nhanvien = await nhanvienServices.getNhanvienByMaNV(MaNV);
      res.json(nhanvien);
    } catch (err) {
      logger.error(`Controller Error: getByMaNV failed (${MaNV})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  getByMaPB: async (req, res) => {
    const MaPB = req.params.MaPB;
    try {
      const nhanvien = await nhanvienServices.getNhanvienByMaPB(MaPB);
      res.json(nhanvien);
    } catch (err) {
      logger.error(`Controller Error: getByMaPB failed (${MaPB})`, err);
      res.status(404).json({ message: err.message });
    }
  },

  // API Thống kê số ngày công theo MaNV (Câu 10)
  getNgayCongThongKe: async (req, res) => {
    const MaNV = req.params.MaNV;
    try {
      logger.info(`Controller: GET /api/thongke/nhanvien/${MaNV}/ngaycong`);
      const kq = await nhanvienServices.getThongKeNgayCong(MaNV);
      res.json(kq);
    } catch (err) {
      logger.error("Controller Error: getNgayCongThongKe failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const validData = validateCreateNhanvien(req.body);
      const dto = new CreateNhanvienDTO(validData);
      const nhanvien = await nhanvienServices.createNhanvien(dto);
      res.status(201).json(nhanvien);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    const MaNV = req.params.MaNV;
    try {
      const validData = validateUpdateNhanvien(req.body);
      const dto = new UpdateNhanvienDTO(validData);
      const nhanvien = await nhanvienServices.updateNhanvien(MaNV, dto);
      res.json(nhanvien);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    const MaNV = req.params.MaNV;
    try {
      const result = await nhanvienServices.deleteNhanvien(MaNV);
      res.json(result);
    } catch (err) {
      res.status(404).json({ message: err.message });
    }
  },
};