export class CreateNhanvienDTO {
  constructor({ MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB }) {
    this.MaNV = MaNV;
    this.HoTen = HoTen;
    this.NgaySinh = NgaySinh;
    this.Phai = Phai;
    this.DiaChi = DiaChi;
    this.MaPB = MaPB;
  }
}