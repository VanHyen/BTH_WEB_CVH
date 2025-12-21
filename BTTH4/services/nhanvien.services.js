import { nhanvienRepository } from "../repositories/nhanvien.repository.js";
import { NhanvienDTO } from "../dtos/nhanviens/nhanvien.dto.js";
import { ThongKeDTO } from "../dtos/nhanviens/nhanvienthongke.dto.js";
import { logger } from "../config/logger.js";

export const nhanvienServices = {
  // 1. Lấy danh sách nhân viên
  getAll: async () => {
    logger.info("Service: Getting all nhanvien");
    const nhanvien = await nhanvienRepository.getAll();
    return nhanvien.map((s) => new NhanvienDTO(s));
  },

  // 2. Lấy thông tin chi tiết 1 nhân viên theo MaNV
  getNhanvienByMaNV: async (MaNV) => {
    logger.info(`Service: Getting nhanvien by MaNV ${MaNV}`);
    const nhanvien = await nhanvienRepository.getByMaNV(MaNV);

    if (!nhanvien) {
      logger.warn(`Service Warning: Nhanvien ${MaNV} not found`);
      throw new Error("Nhanvien not found");
    }
    // Trả về 1 đối tượng duy nhất (không cần .map vì repo đã trả về rows[0])
    return new NhanvienDTO(nhanvien);
  },

  // 7. Lấy nhân viên theo phòng ban
  getNhanvienByMaPB: async (MaPB) => {
    logger.info(`Service: Getting nhanvien by MaPB ${MaPB}`);
    const nhanvien = await nhanvienRepository.getByMaPB(MaPB);

    if (!nhanvien || nhanvien.length === 0) {
      logger.warn(`Service Warning: Nhanvien with MaPB ${MaPB} not found`);
      throw new Error("Nhanvien not found");
    }

    return nhanvien.map((s) => new NhanvienDTO(s));
  },

  // 10. Thống kê số ngày công của 1 nhân viên cụ thể theo yêu cầu đề bài
  getThongKeNgayCong: async (MaNV) => {
    logger.info(`Service: Thống kê ngày công cho nhân viên ${MaNV}`);
    
    const kq = await nhanvienRepository.getNgayCongByMaNV(MaNV);
    
    if (!kq) {
      logger.warn(`Service Warning: Nhanvien ${MaNV} not found for statistics`);
      throw new Error("Nhanvien not found");
    }

    return new ThongKeDTO(kq);
  },

  // 3. Thêm mới nhân viên
  createNhanvien: async (dto) => {
    logger.info(`Service: Creating new nhanvien ${dto.HoTen}`);
    // Đảm bảo truyền đúng các trường PascalCase vào repository
    const created = await nhanvienRepository.create(dto);
    return new NhanvienDTO(created);
  },

  // 4. Cập nhật nhân viên
  updateNhanvien: async (MaNV, dto) => {
    logger.info(`Service: Updating nhanvien ${MaNV}`);

    const existing = await nhanvienRepository.getByMaNV(MaNV);
    if (!existing) {
      logger.warn(`Service Warning: Cannot update. Nhanvien ${MaNV} not found`);
      throw new Error("Nhanvien not found");
    }

    const updated = await nhanvienRepository.update(MaNV, dto);
    return new NhanvienDTO(updated);
  },

  // 5. Xóa nhân viên
  deleteNhanvien: async (MaNV) => {
    logger.info(`Service: Deleting nhanvien ${MaNV}`);

    const existing = await nhanvienRepository.getByMaNV(MaNV);
    if (!existing) {
      logger.warn(`Service Warning: Cannot delete. Nhanvien ${MaNV} not found`);
      throw new Error("Nhanvien not found");
    }

    await nhanvienRepository.delete(MaNV);
    return { message: "Nhanvien deleted successfully" };
  },
};