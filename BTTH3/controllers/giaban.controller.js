import giaBanService from '../services/giaban.services.js'; // Nhớ có .js

class GiaBanController {
    async getHistory(req, res) {
        try {
            const result = await giaBanService.getHistory(req.params.maHang);
            res.json(result);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }

    async getCurrent(req, res) {
        try {
            const result = await giaBanService.getCurrentPrice(req.params.maHang);
            if (!result) return res.status(404).json({ message: 'Chưa có giá cho sản phẩm này' });
            res.json(result);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }

    async create(req, res) {
        try {
            const result = await giaBanService.create(req.body);
            res.status(201).json(result);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }

    async update(req, res) {
        try {
            const result = await giaBanService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }

    async delete(req, res) {
        try {
            await giaBanService.delete(req.params.id);
            res.json({ message: 'Deleted' });
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
}

export default new GiaBanController(); // <-- ĐÂY LÀ DÒNG FIX LỖI "does not provide an export named default"