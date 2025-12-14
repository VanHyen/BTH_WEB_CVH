import giaBanRepo from '../repositories/giaban.repositories.js'; // Nhớ có .js

class GiaBanService {
    getHistory(maHang) { return giaBanRepo.getHistoryByMaHang(maHang); }
    getCurrentPrice(maHang) { return giaBanRepo.getCurrentPrice(maHang); }
    create(data) { return giaBanRepo.create(data); }
    update(id, data) { return giaBanRepo.update(id, data); }
    delete(id) { return giaBanRepo.delete(id); }
}

export default new GiaBanService(); // <-- QUAN TRỌNG: export default