import { Router } from "express";
import { sanphamController } from "../controllers/sanpham.controller.js";
import { danhmucController } from "../controllers/danhmuc.controller.js";
import { nhanvienController } from "../controllers/nhanvien.controller.js";
import { phongbanController } from "../controllers/phongban.controller.js";
import { congtrinhController } from "../controllers/congtrinh.controller.js";
import { congController } from "../controllers/cong.controller.js";

const router = Router();

// ============================================================
// BÀI TẬP 1: QUẢN LÝ BÁN HÀNG (Sản phẩm & Danh mục)
// ============================================================

// 10. Thống kê sản phẩm theo danh mục
router.get("/thongke/sanpham-danhmuc", sanphamController.getSanPhamByDanhMucthongke);

// 8. Tìm kiếm sản phẩm theo tên
router.get("/sanpham/timkiem", sanphamController.getByTen);

// 1 & 9. Lấy danh sách sản phẩm (Bao gồm phân trang và sắp xếp)
router.get("/sanpham", sanphamController.getAllWithPagination);

// 4. Lấy sản phẩm theo danh mục
router.get("/danhmuc/:MaDanhMuc/sanpham", sanphamController.getByMaDanhMuc);

// 5. Thêm mới sản phẩm
router.post("/sanpham", sanphamController.create);

// 6. Cập nhật sản phẩm
router.put("/sanpham/:Ma", sanphamController.update);

// 7. Xóa sản phẩm
router.delete("/sanpham/:Ma", sanphamController.delete);

// 2. Chi tiết sản phẩm
router.get("/sanpham/:Ma", sanphamController.getByMa);

// 3. Lấy danh sách danh mục
router.get("/danhmuc", danhmucController.getAll);


// ============================================================
// BÀI TẬP 2: QUẢN LÝ NHÂN VIÊN (Nhân viên, Phòng ban, Công trình)
// ============================================================

// 10. Thống kê số ngày công của nhân viên theo mã
// GET /api/thongke/nhanvien/{MaNV}/ngaycong
router.get("/thongke/nhanvien/:MaNV/ngaycong", nhanvienController.getNgayCongThongKe);

// 1. API lấy danh sách nhân viên (bao gồm phòng ban)
router.get("/nhanvien", nhanvienController.getAll);

// 3. API thêm mới nhân viên
router.post("/nhanvien", nhanvienController.create);

// 4. API cập nhật thông tin nhân viên
router.put("/nhanvien/:MaNV", nhanvienController.update);

// 5. API xóa nhân viên
router.delete("/nhanvien/:MaNV", nhanvienController.delete);

// 7. API lấy nhân viên theo phòng ban cụ thể
router.get("/phongban/:MaPB/nhanvien", nhanvienController.getByMaPB);

// 6. API lấy danh sách phòng ban
router.get("/phongban", phongbanController.getAll);

// 8. API lấy danh sách công trình
router.get("/congtrinh", congtrinhController.getAll);

// 9. API phân công nhân viên tham gia công trình
router.post("/cong", congController.create);

// 2. API lấy thông tin chi tiết nhân viên
router.get("/nhanvien/:MaNV", nhanvienController.getByMaNV);
// Cập nhật số ngày công của nhân viên tại công trình
router.put("/cong/:MaCT/:MaNV", congController.update);

export default router;