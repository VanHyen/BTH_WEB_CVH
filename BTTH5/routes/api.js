import { Router } from "express";
import { sanphamController } from "../controllers/sanpham.controller.js";
import { danhmucController } from "../controllers/danhmuc.controller.js"; 

import { basicAuth } from "../middlewares/auth.middleware.js";

const router = Router();

// =============================================================
// KHU VỰC 1: CÔNG KHAI (Tương đương [AllowAnonymous])
// Những route nằm ở đây KHÔNG bị kiểm tra mật khẩu
// =============================================================

// Ai cũng được xem danh sách và tìm kiếm
router.get("/sanpham", sanphamController.getAllWithPagination);
router.get("/sanpham/timkiem", sanphamController.getByTen);
router.get("/sanpham/:Ma", sanphamController.getByMa);
router.get("/thongke/sanpham-danhmuc", sanphamController.getSanPhamByDanhMucthongke);
router.get("/danhmuc/:MaDanhMuc/sanpham", sanphamController.getByMaDanhMuc);
// =============================================================
// TRẠM KIỂM SOÁT BẢO MẬT (Tương đương [Authorize])
// =============================================================
router.use(basicAuth); 
// Kể từ dòng này trở xuống, ai không có nick admin/123456 là bị chặn hết!


// =============================================================
// KHU VỰC 2: BẢO MẬT (Admin mới được vào)
// =============================================================

// Chỉ Admin mới được Thêm - Sửa - Xóa
router.post("/sanpham", sanphamController.create);
router.put("/sanpham/:Ma", sanphamController.update);
router.delete("/sanpham/:Ma", sanphamController.delete);

export default router;
