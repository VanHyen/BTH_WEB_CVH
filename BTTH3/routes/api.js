import express from 'express';
// ⚠️ QUAN TRỌNG: Bỏ dấu { } và thêm đuôi .js
import hangHoaController from '../controllers/hanghoa.controller.js';
import giaBanController from '../controllers/giaban.controller.js'; 
import { sanphamController } from '../controllers/sanpham.controller.js';

const router = express.Router();    

// ================= HÀNG HÓA =================
router.get('/hanghoa', hangHoaController.getAllOrFilter);
router.get('/hanghoa/:id', hangHoaController.getDetail);
router.post('/hanghoa', hangHoaController.create);
router.put('/hanghoa/:id', hangHoaController.update);
router.delete('/hanghoa/:id', hangHoaController.delete);

// ================= GIÁ BÁN =================
router.get('/giaban/history/:maHang', giaBanController.getHistory);
router.get('/giaban/current/:maHang', giaBanController.getCurrent);
router.post('/giaban', giaBanController.create);
router.put('/giaban/:id', giaBanController.update);
router.delete('/giaban/:id', giaBanController.delete);

//Sản phẩm// =================== SẢN PHẨM API ===================
// 10. Thống kê (Phải đặt TRƯỚC các route có tham số :id)
router.get('/thongke/sanpham-danhmuc', sanphamController.getStats);
// 8. Tìm kiếm (Phải đặt TRƯỚC route :id để tránh hiểu nhầm "timkiem" là id)
router.get('/sanpham/timkiem', sanphamController.search);
// 4. Lấy theo danh mục
router.get('/danhmuc/:maDanhMuc/sanpham', sanphamController.getByDanhMuc);
// 1 & 9. Lấy danh sách (Có hỗ trợ ?page=...&sort=...)
router.get('/sanpham', sanphamController.getAll);
// 2. Lấy chi tiết (Đặt ở cuối nhóm GET để tránh xung đột)
router.get('/sanpham/:id', sanphamController.getById);
// 5. Thêm mới
router.post('/sanpham', sanphamController.create);
// 6. Cập nhật
router.put('/sanpham/:id', sanphamController.update);
// 7. Xóa
router.delete('/sanpham/:id', sanphamController.delete);


// =================== DANH MỤC API (Ví dụ) ===================
// router.get('/danhmuc', danhMucController.getAll); // API số 3

export default router;
