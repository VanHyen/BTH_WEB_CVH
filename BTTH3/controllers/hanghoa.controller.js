import hangHoaService from '../services/hanghoa.services.js'; // <-- Thêm .js

class HangHoaController {
    async getAllOrFilter(req, res) {
        try {
            const { maloai, tenloai, saphet, min, max } = req.query;

            if (maloai) return res.json(await hangHoaService.getByMaLoai(maloai));
            if (tenloai) return res.json(await hangHoaService.getByTenLoai(tenloai));
            if (saphet === 'true') return res.json(await hangHoaService.getLowStock());
            if (min && max) return res.json(await hangHoaService.getByPriceRange(min, max));

            return res.json(await hangHoaService.getAll());
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async getDetail(req, res) {
        try {
            const result = await hangHoaService.getDetailWithPrice(req.params.id);
            if (!result) return res.status(404).json({ message: 'Not found' });
            res.json(result);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    async create(req, res) {
        try {
            const result = await hangHoaService.create(req.body);
            res.status(201).json(result);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }

    async update(req, res) {
        try {
            const result = await hangHoaService.update(req.params.id, req.body);
            res.json(result);
        } catch (err) { res.status(500).json({ error: err.message }); }
    }

    async delete(req, res) {
        try {
            await hangHoaService.delete(req.params.id);
            res.json({ message: 'Deleted' });
        } catch (err) { res.status(500).json({ error: err.message }); }
    }
}

export default new HangHoaController(); // <-- Quan trọng: export default