import { sanphamService } from "../services/sanpham.services.js"; 
import { logger } from "../config/logger.js";
export const sanphamController = {

    // === Xử lý API 1 (Lấy hết) & API 9 (Phân trang/Sắp xếp) ===
    getAll: async (req, res) => {
        try {
            // Kiểm tra xem có tham số phân trang không (API 9)
            const { page, size, sort } = req.query;
            
            if (page || size || sort) {
                logger.info(`Controller: GET /sanphams (Paging: page=${page}, size=${size}, sort=${sort})`);
                const result = await sanphamService.getPagingSanPhams(page, size, sort);
                return res.status(200).json(result);
            }

            // Nếu không có tham số, trả về tất cả (API 1)
            logger.info("Controller: GET /sanphams (All)");
            const result = await sanphamService.getAllSanPhams();
            res.status(200).json(result);
        } catch (err) {
            logger.error("Controller Error: getAll failed", err);
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 2: Lấy chi tiết ===
    getById: async (req, res) => {
        try {
            const { id } = req.params;
            logger.info(`Controller: GET /sanphams/${id}`);
            
            const sanpham = await sanphamService.getSanPhamById(id);
            
            if (!sanpham) {
                return res.status(404).json({ message: `Không tìm thấy sản phẩm có mã ${id}` });
            }
            
            res.status(200).json(sanpham);
        } catch (err) {
            logger.error(`Controller Error: getById ${req.params.id} failed`, err);
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 4: Lấy theo danh mục ===
    getByDanhMuc: async (req, res) => {
        try {
            const { maDanhMuc } = req.params;
            logger.info(`Controller: GET /danhmuc/${maDanhMuc}/sanpham`);

            const listSanPham = await sanphamService.getSanPhamsByDanhMuc(maDanhMuc);
            // Dù mảng rỗng thì vẫn trả về 200 OK (Danh sách rỗng)
            res.status(200).json(listSanPham);
        } catch (err) {
            logger.error("Controller Error: getByDanhMuc failed", err);
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 5: Thêm mới ===
    create: async (req, res) => {
        try {
            logger.info("Controller: POST /sanphams");
            const data = req.body;

            // Validate cơ bản (Bạn có thể dùng Zod/Joi ở đây)
            if (!data.Ma || !data.Ten || !data.MaDanhMuc) {
                return res.status(400).json({ message: "Thiếu thông tin bắt buộc (Ma, Ten, MaDanhMuc)" });
            }

            const newSanPham = await sanphamService.createSanPham(data);
            res.status(201).json({ message: "Tạo thành công", data: newSanPham });
        } catch (err) {
            logger.error("Controller Error: create failed", err);
            // Kiểm tra lỗi trùng khóa chính (Duplicate entry) của MySQL
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: "Mã sản phẩm đã tồn tại" });
            }
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 6: Cập nhật ===
    update: async (req, res) => {
        try {
            const { id } = req.params;
            const data = req.body;
            logger.info(`Controller: PUT /sanphams/${id}`);

            const updatedSanPham = await sanphamService.updateSanPham(id, data);

            if (!updatedSanPham) {
                return res.status(404).json({ message: "Không tìm thấy sản phẩm để cập nhật" });
            }

            res.status(200).json({ message: "Cập nhật thành công", data: updatedSanPham });
        } catch (err) {
            logger.error("Controller Error: update failed", err);
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 7: Xóa ===
    delete: async (req, res) => {
        try {
            const { id } = req.params;
            logger.info(`Controller: DELETE /sanphams/${id}`);

            const isDeleted = await sanphamService.deleteSanPham(id);

            if (!isDeleted) {
                return res.status(404).json({ message: "Không tìm thấy sản phẩm để xóa" });
            }

            res.status(200).json({ message: "Xóa thành công" });
        } catch (err) {
            logger.error("Controller Error: delete failed", err);
            // Kiểm tra lỗi ràng buộc khóa ngoại (ví dụ: sp đã có trong hóa đơn)
            if (err.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(400).json({ message: "Không thể xóa sản phẩm này vì đã phát sinh dữ liệu liên quan." });
            }
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 8: Tìm kiếm ===
    search: async (req, res) => {
        try {
            // Lấy từ query params: /api/sanpham/timkiem?ten=abc
            const { ten } = req.query; 
            logger.info(`Controller: GET /sanpham/timkiem?ten=${ten}`);

            if (!ten) {
                return res.status(400).json({ message: "Vui lòng nhập từ khóa 'ten'" });
            }

            const result = await sanphamService.searchSanPhams(ten);
            res.status(200).json(result);
        } catch (err) {
            logger.error("Controller Error: search failed", err);
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    },

    // === Xử lý API 10: Thống kê ===
    getStats: async (req, res) => {
        try {
            logger.info("Controller: GET /thongke/sanpham-danhmuc");
            const result = await sanphamService.getStats();
            res.status(200).json(result);
        } catch (err) {
            logger.error("Controller Error: getStats failed", err);
            res.status(500).json({ message: "Lỗi Server", error: err.message });
        }
    }
};