import { sanphamRepository } from "../repositories/sanpham.repositories.js"; // Lưu ý đúng tên file repositories
import { logger } from "../config/logger.js";
import { SanPhamDTO } from "../dtos/dtos/sanphams/sanpham.dto.js"; // Import DTO của bạn

export const sanphamService = {
  
  // 1. API: Lấy tất cả
  getAllSanPhams: async () => {
    logger.info("Service: Executing getAllSanPhams");
    const data = await sanphamRepository.getAll();
    // Map qua DTO nếu cần, hoặc trả về luôn
    return data.map(item => new SanPhamDTO(item));
  },

  // 2. API: Lấy chi tiết
  getSanPhamById: async (id) => {
    logger.info(`Service: Executing getSanPhamById for ID ${id}`);
    const data = await sanphamRepository.getById(id);
    if (!data) return null; // Báo hiệu không tìm thấy
    return new SanPhamDTO(data);
  },

  // 4. API: Lấy theo danh mục
  getSanPhamsByDanhMuc: async (maDanhMuc) => {
    logger.info(`Service: Executing getSanPhamsByDanhMuc for ID ${maDanhMuc}`);
    const data = await sanphamRepository.getByCategoryId(maDanhMuc);
    return data.map(item => new SanPhamDTO(item));
  },

  // 5. API: Thêm mới
  createSanPham: async (sanphamData) => {
    logger.info("Service: Executing createSanPham");
    // Gọi Repo để lưu
    await sanphamRepository.create(sanphamData);
    // Trả về chính data đó (hoặc query lại để lấy full info)
    return sanphamData;
  },

  // 6. API: Cập nhật
  updateSanPham: async (id, sanphamData) => {
    logger.info(`Service: Executing updateSanPham for ID ${id}`);
    
    // Kiểm tra tồn tại trước
    const exists = await sanphamRepository.getById(id);
    if (!exists) return null;

    await sanphamRepository.update(id, sanphamData);
    return { Ma: id, ...sanphamData };
  },

  // 7. API: Xóa
  deleteSanPham: async (id) => {
    logger.info(`Service: Executing deleteSanPham for ID ${id}`);
    
    const result = await sanphamRepository.delete(id);
    // result.affectedRows > 0 nghĩa là có xóa được dòng nào đó
    return result.affectedRows > 0;
  },

  // 8. API: Tìm kiếm
  searchSanPhams: async (keyword) => {
    logger.info(`Service: Executing searchSanPhams with '${keyword}'`);
    const data = await sanphamRepository.searchByName(keyword);
    return data.map(item => new SanPhamDTO(item));
  },

  // 9. API: Phân trang & Sắp xếp
  getPagingSanPhams: async (page, size, sort) => {
    logger.info(`Service: Executing getPagingSanPhams page:${page}, size:${size}`);
    
    // Xử lý logic tính toán offset
    const limit = parseInt(size) || 10;
    const pageNum = parseInt(page) || 1;
    const offset = (pageNum - 1) * limit;

    // Xử lý logic sort (ví dụ: "donGia,desc")
    let sortField = 'DonGia'; // Mặc định
    let sortType = 'ASC';     // Mặc định

    if (sort) {
      const parts = sort.split(',');
      // Validate field để tránh SQL Injection
      if (parts[0] === 'donGia') sortField = 'DonGia';
      if (parts[0] === 'ten') sortField = 'Ten';
      
      if (parts[1] && parts[1].toUpperCase() === 'DESC') {
        sortType = 'DESC';
      }
    }

    const data = await sanphamRepository.getAllPaging(limit, offset, sortField, sortType);
    return data.map(item => new SanPhamDTO(item));
  },

  // 10. API: Thống kê
  getStats: async () => {
    logger.info("Service: Executing getStats");
    return await sanphamRepository.getStats();
  }
};