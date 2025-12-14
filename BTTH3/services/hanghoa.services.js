import hangHoaRepo from '../repositories/hanghoa.repositories.js'; // <-- Thêm .js

class HangHoaService {
    getAll() { return hangHoaRepo.getAll(); }
    getById(id) { return hangHoaRepo.getById(id); }
    
    getByMaLoai(maLoai) { return hangHoaRepo.getByMaLoai(maLoai); }
    getByTenLoai(tenLoai) { return hangHoaRepo.getByTenLoai(tenLoai); }
    getLowStock() { return hangHoaRepo.getLowStock(); }
    getByPriceRange(min, max) { return hangHoaRepo.getByPriceRange(min, max); }
    getDetailWithPrice(id) { return hangHoaRepo.getDetailWithPrice(id); }

    create(data) { return hangHoaRepo.create(data); }
    update(id, data) { return hangHoaRepo.update(id, data); }
    delete(id) { return hangHoaRepo.delete(id); }
}

export default new HangHoaService(); // <-- Thay đổi quan trọng