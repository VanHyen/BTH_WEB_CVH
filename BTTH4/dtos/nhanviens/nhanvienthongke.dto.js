export class ThongKeDTO {
  constructor(data) {
    this.MaNV = data.MaNV;
    this.HoTen = data.HoTen;
    this.MaPB = data.MaPB;
    this.SoNgayCong = parseInt(data.SoNgayCong) || 0;
  }
}