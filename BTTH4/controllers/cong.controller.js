import { CreateCongDTO } from "../dtos/congs/create.cong.dto.js";
import { congServices } from "../services/cong.services.js";
import { validateCreateCong } from "../validators/congs/create.cong.validator.js";
import { logger } from "../config/logger.js";

export const congController = {
  getAll: async (req, res) => {
    try {
      logger.info("Controller: GET /cong");
      const cong = await congServices.getAll();
      res.json(cong);
    } catch (err) {
      logger.error("Controller Error: getAll failed", err);
      res.status(500).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      logger.info("Controller: POST /cong");
      const validData = validateCreateCong(req.body);
      const dto = new CreateCongDTO(validData);

      const cong = await congServices.createCong(dto);
      res.status(201).json(cong);
    } catch (err) {
      logger.error("Controller Error: create failed", err);
      res.status(400).json({ message: err.message });
    }
  },
  update: async (req, res) => {
    try {
      const { MaCT, MaNV } = req.params;
      const validData = validateUpdateCong(req.body);
      const dto = new UpdateCongDTO(validData);
      const result = await congServices.updateCong(MaCT, MaNV, dto);
      res.json(result);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
};