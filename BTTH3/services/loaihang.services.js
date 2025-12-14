const loaiHangRepo = require('../repositories/loaihang.repositories');
const LoaiHangDTO = require('../dtos/users/loaihang/loaihang.dto');

class LoaiHangService {
    async getAll() {
        const data = await loaiHangRepo.getAll();
        return data.map(item => new LoaiHangDTO(item));
    }

    async getById(id) {
        const item = await loaiHangRepo.getById(id);
        if (!item) return null;
        return new LoaiHangDTO(item);
    }

    async create(data) {
        return await loaiHangRepo.create(data);
    }

    async update(id, data) {
        return await loaiHangRepo.update(id, data);
    }

    async delete(id) {
        return await loaiHangRepo.delete(id);
    }
}

module.exports = new LoaiHangService();