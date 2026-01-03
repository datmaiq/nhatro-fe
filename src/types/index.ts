export type Room = {
  id?: string;
  _id?: string;
  tenPhong: string;
  nhom: string;
  dienTich: number;
  giaThue: number;
  mucGiaTienCoc: number;
  tienNo: number;
  khachThue: string;
  soLuongKhach: number;
  ngayLapHoaDon: string;
  chuKyThuTien: string;
  ngayVaoO: string;
  thoiHanHopDong: string;
  tinhTrang: 'Đang trống' | 'Chờ kí thu tôi' | 'Đã thuê';
  taiChinh: 'Chưa thu lần nào' | 'Chờ kí thu tôi';
  dichVu: {
    tienDien: {
      enabled: boolean;
      chiSo: number;
      gia: number;
    };
    tienNuoc: {
      enabled: boolean;
      chiSo: number;
      gia: number;
    };
    tienRac: {
      enabled: boolean;
      soLuong: number;
      gia: number;
    };
  };
  createdAt?: string;
  updatedAt?: string;
};

export type ServiceType = 'tienDien' | 'tienNuoc' | 'tienRac';


