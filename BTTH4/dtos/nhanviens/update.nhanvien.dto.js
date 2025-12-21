export class UpdateNhanvienDTO {
  constructor({ HoTen, NgaySinh, Phai, DiaChi, MaPB }) {
    this.HoTen = HoTen;
    this.NgaySinh = NgaySinh;
    this.Phai = Phai;
    this.DiaChi = DiaChi;
    this.MaPB = MaPB;
  }
}