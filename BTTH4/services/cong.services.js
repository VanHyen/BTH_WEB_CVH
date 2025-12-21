import { congRepository } from "../repositories/cong.repository.js";
import { CongDTO } from "../dtos/congs/cong.dto.js";
import { UpdateCongDTO } from "../dtos/congs/update.cong.dto.js";
import { logger } from "../config/logger.js";

export const congServices = {
  // 1. Lấy danh sách phân công
  getAll: async () => {
    logger.info("Service: Getting all congs");
    const cong = await congRepository.getAll();
    return cong.map((s) => new CongDTO(s));
  },

  // 9. Phân công nhân viên tham gia công trình (Tạo mới)
  createCong: async (dto) => {
    logger.info(`Service: Creating new cong for MaNV: ${dto.MaNV}`);
    const created = await congRepository.create(dto);
    return new CongDTO(created);
  },

  // Cập nhật số ngày công cho nhân viên
  updateCong: async (MaCT, MaNV, dto) => {
    logger.info(`Service: Updating work days for MaNV: ${MaNV} at MaCT: ${MaCT}`);
    
    // Gọi repository xử lý cập nhật dựa trên cặp khóa chính
    const updated = await congRepository.update(MaCT, MaNV, dto);
    
    // Trả về DTO cập nhật (thường chỉ chứa số ngày công mới)
    return new UpdateCongDTO(updated);
  }
};