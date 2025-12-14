const loaiHangService = require('../services/loaihang.services');

class LoaiHangController {
    async getAll(req, res) {
        try {
            const result = await loaiHangService.getAll();
            res.status(200).json(result);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getById(req, res) {
        try {
            const result = await loaiHangService.getById(req.params.id);
            if (!result) return res.status(404).json({ message: 'Không tìm thấy loại hàng' });
            res.status(200).json(result);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async create(req, res) {
        try {
            const result = await loaiHangService.create(req.body);
            res.status(201).json({ message: 'Tạo thành công', data: result });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async update(req, res) {
        try {
            const result = await loaiHangService.update(req.params.id, req.body);
            res.status(200).json({ message: 'Cập nhật thành công', data: result });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async delete(req, res) {
        try {
            await loaiHangService.delete(req.params.id);
            res.status(200).json({ message: 'Xóa thành công' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new LoaiHangController();