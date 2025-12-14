class CreateLoaiHangDTO {
    constructor({ MaLoai, TenLoai, MoTa }) {
        this.MaLoai = MaLoai; // ID nhập tay
        this.TenLoai = TenLoai;
        this.MoTa = MoTa;
    }
}
module.exports = CreateLoaiHangDTO;