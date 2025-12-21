--Bài 1
-- 1. Tạo cơ sở dữ liệu
CREATE DATABASE IF NOT EXISTS QuanLyNhanVien CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE QuanLyNhanVien;

-- 2. Bảng Phòng Ban
CREATE TABLE IF NOT EXISTS PhongBan (
    MaPB VARCHAR(10) PRIMARY KEY,
    TenPB VARCHAR(100) NOT NULL
);

-- 3. Bảng Nhân Viên
CREATE TABLE IF NOT EXISTS NhanVien (
    MaNV VARCHAR(10) PRIMARY KEY,
    HoTen VARCHAR(100) NOT NULL,
    NgaySinh DATE,
    Phai VARCHAR(10),
    DiaChi VARCHAR(200),
    MaPB VARCHAR(10),
    CONSTRAINT fk_nhanvien_phongban FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB) ON DELETE SET NULL
);

-- 4. Bảng Công Trình
CREATE TABLE IF NOT EXISTS CongTrinh (
    MaCT VARCHAR(10) PRIMARY KEY,
    TenCT VARCHAR(200) NOT NULL,
    DiaDiem VARCHAR(200),
    NgayCapGP DATE,
    NgayKC DATE
);

-- 5. Bảng Công (Bảng trung gian phân công nhân viên)
CREATE TABLE IF NOT EXISTS Cong (
    MaCT VARCHAR(10),
    MaNV VARCHAR(10),
    SLNgayCong INT DEFAULT 0,
    PRIMARY KEY (MaCT, MaNV),
    CONSTRAINT fk_cong_congtrinh FOREIGN KEY (MaCT) REFERENCES CongTrinh(MaCT) ON DELETE CASCADE,
    CONSTRAINT fk_cong_nhanvien FOREIGN KEY (MaNV) REFERENCES NhanVien(MaNV) ON DELETE CASCADE
);

-- 6. Dữ liệu mẫu Phòng Ban
INSERT INTO PhongBan (MaPB, TenPB) VALUES
('PB01', 'Hành chính'),
('PB02', 'Kế toán'),
('PB03', 'Kỹ thuật'),
('PB04', 'Nhân sự'),
('PB05', 'Kinh doanh'),
('PB06', 'Marketing');

-- 7. Dữ liệu mẫu Nhân Viên
INSERT INTO NhanVien (MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB) VALUES
('NV01', 'Nguyễn Văn A', '1990-05-10', 'Nam', 'Hà Nội', 'PB01'),
('NV02', 'Trần Thị B', '1992-08-21', 'Nữ', 'Hải Phòng', 'PB02'),
('NV03', 'Lê Văn C', '1989-12-02', 'Nam', 'Đà Nẵng', 'PB03'),
('NV04', 'Phạm Thị D', '1995-07-13', 'Nữ', 'Hà Nội', 'PB04'),
('NV05', 'Hoàng Văn E', '1991-01-25', 'Nam', 'Nam Định', 'PB05'),
('NV06', 'Vũ Thị F', '1993-11-10', 'Nữ', 'Quảng Ninh', 'PB06'),
('NV07', 'Đặng Văn G', '1988-09-05', 'Nam', 'Hải Dương', 'PB01'),
('NV08', 'Bùi Thị H', '1996-03-17', 'Nữ', 'Hưng Yên', 'PB01');

-- 8. Dữ liệu mẫu Công Trình
INSERT INTO CongTrinh (MaCT, TenCT, DiaDiem, NgayCapGP, NgayKC) VALUES
('CT01', 'Xây dựng nhà A', 'Hà Nội', '2022-01-15', '2022-03-01'),
('CT02', 'Sửa chữa đường B', 'Hải Phòng', '2021-09-20', '2021-10-01'),
('CT03', 'Làm cầu C', 'Đà Nẵng', '2023-02-05', '2023-03-10'),
('CT04', 'Nhà máy nước D', 'Quảng Ninh', '2022-05-01', '2022-09-15'),
('CT05', 'Chung cư E', 'Hà Nội', '2023-01-10', '2023-06-30');

-- 9. Dữ liệu mẫu Phân Công (Bảng Cong)
INSERT INTO Cong (MaCT, MaNV, SLNgayCong) VALUES
('CT01', 'NV01', 20),
('CT01', 'NV02', 15),
('CT02', 'NV02', 18),
('CT03', 'NV03', 22),
('CT04', 'NV04', 25),
('CT05', 'NV01', 10);

--Bài 2
-- 1. Tạo cơ sở dữ liệu
CREATE DATABASE IF NOT EXISTS QuanLyNhanVien CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE QuanLyNhanVien;

-- 2. Bảng Phòng Ban
CREATE TABLE IF NOT EXISTS PhongBan (
    MaPB VARCHAR(10) PRIMARY KEY,
    TenPB VARCHAR(100) NOT NULL
);

-- 3. Bảng Nhân Viên
CREATE TABLE IF NOT EXISTS NhanVien (
    MaNV VARCHAR(10) PRIMARY KEY,
    HoTen VARCHAR(100) NOT NULL,
    NgaySinh DATE,
    Phai VARCHAR(10),
    DiaChi VARCHAR(200),
    MaPB VARCHAR(10),
    CONSTRAINT fk_nhanvien_phongban FOREIGN KEY (MaPB) REFERENCES PhongBan(MaPB) ON DELETE SET NULL
);

-- 4. Bảng Công Trình
CREATE TABLE IF NOT EXISTS CongTrinh (
    MaCT VARCHAR(10) PRIMARY KEY,
    TenCT VARCHAR(200) NOT NULL,
    DiaDiem VARCHAR(200),
    NgayCapGP DATE,
    NgayKC DATE
);

-- 5. Bảng Công (Bảng trung gian phân công nhân viên)
CREATE TABLE IF NOT EXISTS Cong (
    MaCT VARCHAR(10),
    MaNV VARCHAR(10),
    SLNgayCong INT DEFAULT 0,
    PRIMARY KEY (MaCT, MaNV),
    CONSTRAINT fk_cong_congtrinh FOREIGN KEY (MaCT) REFERENCES CongTrinh(MaCT) ON DELETE CASCADE,
    CONSTRAINT fk_cong_nhanvien FOREIGN KEY (MaNV) REFERENCES NhanVien(MaNV) ON DELETE CASCADE
);

-- 6. Dữ liệu mẫu Phòng Ban
INSERT INTO PhongBan (MaPB, TenPB) VALUES
('PB01', 'Hành chính'),
('PB02', 'Kế toán'),
('PB03', 'Kỹ thuật'),
('PB04', 'Nhân sự'),
('PB05', 'Kinh doanh'),
('PB06', 'Marketing');

-- 7. Dữ liệu mẫu Nhân Viên
INSERT INTO NhanVien (MaNV, HoTen, NgaySinh, Phai, DiaChi, MaPB) VALUES
('NV01', 'Nguyễn Văn A', '1990-05-10', 'Nam', 'Hà Nội', 'PB01'),
('NV02', 'Trần Thị B', '1992-08-21', 'Nữ', 'Hải Phòng', 'PB02'),
('NV03', 'Lê Văn C', '1989-12-02', 'Nam', 'Đà Nẵng', 'PB03'),
('NV04', 'Phạm Thị D', '1995-07-13', 'Nữ', 'Hà Nội', 'PB04'),
('NV05', 'Hoàng Văn E', '1991-01-25', 'Nam', 'Nam Định', 'PB05'),
('NV06', 'Vũ Thị F', '1993-11-10', 'Nữ', 'Quảng Ninh', 'PB06'),
('NV07', 'Đặng Văn G', '1988-09-05', 'Nam', 'Hải Dương', 'PB01'),
('NV08', 'Bùi Thị H', '1996-03-17', 'Nữ', 'Hưng Yên', 'PB01');

-- 8. Dữ liệu mẫu Công Trình
INSERT INTO CongTrinh (MaCT, TenCT, DiaDiem, NgayCapGP, NgayKC) VALUES
('CT01', 'Xây dựng nhà A', 'Hà Nội', '2022-01-15', '2022-03-01'),
('CT02', 'Sửa chữa đường B', 'Hải Phòng', '2021-09-20', '2021-10-01'),
('CT03', 'Làm cầu C', 'Đà Nẵng', '2023-02-05', '2023-03-10'),
('CT04', 'Nhà máy nước D', 'Quảng Ninh', '2022-05-01', '2022-09-15'),
('CT05', 'Chung cư E', 'Hà Nội', '2023-01-10', '2023-06-30');

-- 9. Dữ liệu mẫu Phân Công (Bảng Cong)
INSERT INTO Cong (MaCT, MaNV, SLNgayCong) VALUES
('CT01', 'NV01', 20),
('CT01', 'NV02', 15),
('CT02', 'NV02', 18),
('CT03', 'NV03', 22),
('CT04', 'NV04', 25),
('CT05', 'NV01', 10);