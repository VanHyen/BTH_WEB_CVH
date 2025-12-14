import { Router } from "express";
import { sanphamController } from "../controllers/sanpham.controller.js";
import { danhmucController } from "../controllers/danhmuc.controller.js"; 

const router = Router();

// 10. Thống kê sản phẩm theo danh mục
// GET /api/thongke/sanpham-danhmuc
router.get("/thongke/sanpham-danhmuc", sanphamController.getSanPhamByDanhMucthongke);

// 8. Tìm kiếm sản phẩm theo tên
// GET /api/sanpham/timkiem?Ten=abc
router.get("/sanpham/timkiem", sanphamController.getByTen);

// 1. & 9. Lấy danh sách sản phẩm (Có phân trang)
// GET /api/sanpham?page=1...
router.get("/sanpham", sanphamController.getAllWithPagination);

// 4. Lấy sản phẩm theo danh mục
// GET /api/danhmuc/{maDanhMuc}/sanpham
router.get("/danhmuc/:MaDanhMuc/sanpham", sanphamController.getByMaDanhMuc);

// 5. Thêm mới sản phẩm
// POST /api/sanpham
router.post("/sanpham", sanphamController.create);

// 6. Cập nhật sản phẩm
// PUT /api/sanpham/{ma}
router.put("/sanpham/:Ma", sanphamController.update);

// 7. Xóa sản phẩm
// DELETE /api/sanpham/{ma}
router.delete("/sanpham/:Ma", sanphamController.delete);

// 2. Chi tiết sản phẩm
// GET /api/sanpham/{ma}
router.get("/sanpham/:Ma", sanphamController.getByMa);

// 3. Lấy danh sách danh mục
// GET /api/danhmuc
router.get("/danhmuc", danhmucController.getAll);

export default router;
