import React, { useState, useEffect } from 'react';
import { Drawer, Form, Input, Select, InputNumber, Checkbox, Button, Space, Divider } from 'antd';
import { CloseOutlined, SaveOutlined } from '@ant-design/icons';
import { useUpdateRoom } from '../hooks/useRooms';
import type { Room } from '../types';

const { Option } = Select;

type EditRoomDrawerProps = {
  open: boolean;
  onClose: () => void;
  room: Room | null;
};

const EditRoomDrawer: React.FC<EditRoomDrawerProps> = ({ open, onClose, room }) => {
  const [form] = Form.useForm();
  const [tienDienEnabled, setTienDienEnabled] = useState(false);
  const [tienNuocEnabled, setTienNuocEnabled] = useState(false);
  const [tienRacEnabled, setTienRacEnabled] = useState(false);

  const updateRoomMutation = useUpdateRoom();

  // Initialize form when room changes
  useEffect(() => {
    if (room) {
      form.setFieldsValue({
        tenPhong: room.tenPhong,
        nhom: room.nhom,
        dienTich: room.dienTich,
        giaThue: room.giaThue,
        mucGiaTienCoc: room.mucGiaTienCoc,
        tienNo: room.tienNo,
        khachThue: room.khachThue,
        soLuongKhach: room.soLuongKhach,
        ngayLapHoaDon: room.ngayLapHoaDon,
        chuKyThuTien: room.chuKyThuTien,
        ngayVaoO: room.ngayVaoO,
        thoiHanHopDong: room.thoiHanHopDong,
        tinhTrang: room.tinhTrang,
        taiChinh: room.taiChinh,
        tienDienChiSo: room.dichVu.tienDien.chiSo,
        tienDienGia: room.dichVu.tienDien.gia,
        tienNuocChiSo: room.dichVu.tienNuoc.chiSo,
        tienNuocGia: room.dichVu.tienNuoc.gia,
        tienRacSoLuong: room.dichVu.tienRac.soLuong,
        tienRacGia: room.dichVu.tienRac.gia,
      });
      setTienDienEnabled(room.dichVu.tienDien.enabled);
      setTienNuocEnabled(room.dichVu.tienNuoc.enabled);
      setTienRacEnabled(room.dichVu.tienRac.enabled);
    }
  }, [room, form]);

  const handleSubmit = async () => {
    if (!room) return;

    try {
      const values = await form.validateFields();
      
      const updatedRoom: Partial<Room> = {
        tenPhong: values.tenPhong,
        nhom: values.nhom,
        dienTich: values.dienTich,
        giaThue: values.giaThue,
        mucGiaTienCoc: values.mucGiaTienCoc,
        tienNo: values.tienNo,
        khachThue: values.khachThue,
        soLuongKhach: values.soLuongKhach,
        ngayLapHoaDon: values.ngayLapHoaDon,
        chuKyThuTien: values.chuKyThuTien,
        ngayVaoO: values.ngayVaoO,
        thoiHanHopDong: values.thoiHanHopDong,
        tinhTrang: values.tinhTrang,
        taiChinh: values.taiChinh,
        dichVu: {
          tienDien: {
            enabled: tienDienEnabled,
            chiSo: values.tienDienChiSo,
            gia: values.tienDienGia,
          },
          tienNuoc: {
            enabled: tienNuocEnabled,
            chiSo: values.tienNuocChiSo,
            gia: values.tienNuocGia,
          },
          tienRac: {
            enabled: tienRacEnabled,
            soLuong: values.tienRacSoLuong,
            gia: values.tienRacGia,
          },
        },
      };

      await updateRoomMutation.mutateAsync({
        id: room._id || room.id || '',
        data: updatedRoom,
      });
      
      onClose();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleClose = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Drawer
      title={
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-blue-100 rounded-full">
            <span className="text-xl md:text-2xl">✏️</span>
          </div>
          <span className="text-base md:text-xl font-semibold">
            <span className="hidden sm:inline">Chỉnh sửa phòng: </span>
            {room?.tenPhong}
          </span>
        </div>
      }
      placement="right"
      width="100%"
      style={{ maxWidth: 720 }}
      onClose={handleClose}
      open={open}
      closeIcon={<CloseOutlined />}
      footer={
        <div className="flex justify-end gap-3">
          <Button 
            size="large" 
            icon={<CloseOutlined />} 
            onClick={handleClose}
            className="px-8"
            disabled={updateRoomMutation.isPending}
          >
            Hủy
          </Button>
          <Button 
            type="primary" 
            size="large" 
            icon={<SaveOutlined />} 
            onClick={handleSubmit}
            loading={updateRoomMutation.isPending}
            className="bg-blue-500 hover:bg-blue-600 px-8"
          >
            Lưu thay đổi
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
      >
        <div className="mb-6">
          <div className="border-l-4 border-blue-500 pl-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-800 m-0">Thông tin phòng</h3>
            <p className="text-sm text-gray-500 m-0">Cập nhật thông tin cơ bản của phòng</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <Form.Item
              label={<span>Tên phòng <span className="text-red-500">*</span></span>}
              name="tenPhong"
              rules={[{ required: true, message: 'Vui lòng nhập tên phòng' }]}
            >
              <Input placeholder="Tên phòng" size="large" />
            </Form.Item>

            <Form.Item
              label="Tầng/dãy"
              name="nhom"
            >
              <Select size="large">
                <Option value="Tầng trệt">Tầng trệt</Option>
                <Option value="Tầng 1">Tầng 1</Option>
                <Option value="Tầng 2">Tầng 2</Option>
                <Option value="Tầng 3">Tầng 3</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Diện tích (m2)"
              name="dienTich"
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
              />
            </Form.Item>

            <Form.Item
              label="Giá thuê (đ)"
              name="giaThue"
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
              />
            </Form.Item>

            <Form.Item
              label="Mức giá tiền cọc (đ)"
              name="mucGiaTienCoc"
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
              />
            </Form.Item>

            <Form.Item
              label="Tiền nợ (đ)"
              name="tienNo"
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
              />
            </Form.Item>

            <Form.Item
              label="Số lượng khách"
              name="soLuongKhach"
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
              />
            </Form.Item>

            <Form.Item
              label="Ngày lập hóa đơn"
              name="ngayLapHoaDon"
            >
              <Select size="large">
                {Array.from({ length: 31 }, (_, i) => (
                  <Option key={i + 1} value={`Ngày ${i + 1}`}>Ngày {i + 1}</Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              label="Chu kỳ thu tiền"
              name="chuKyThuTien"
            >
              <Select size="large">
                <Option value="1 tháng">1 tháng</Option>
                <Option value="3 tháng">3 tháng</Option>
                <Option value="6 tháng">6 tháng</Option>
                <Option value="1 năm">1 năm</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Ưu tiên người thuê"
              name="khachThue"
            >
              <Select size="large">
                <Option value="Tất cả">Tất cả</Option>
                <Option value="Nam">Nam</Option>
                <Option value="Nữ">Nữ</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Ngày vào ở"
              name="ngayVaoO"
            >
              <Input size="large" placeholder="VD: 01/01/2024" />
            </Form.Item>

            <Form.Item
              label="Thời hạn hợp đồng"
              name="thoiHanHopDong"
            >
              <Input size="large" placeholder="VD: 1 năm" />
            </Form.Item>

            <Form.Item
              label="Tình trạng"
              name="tinhTrang"
            >
              <Select size="large">
                <Option value="Đang trống">Đang trống</Option>
                <Option value="Chờ kí thu tôi">Chờ kí thu tôi</Option>
                <Option value="Đã thuê">Đã thuê</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label="Tài chính"
              name="taiChinh"
            >
              <Select size="large">
                <Option value="Chưa thu lần nào">Chưa thu lần nào</Option>
                <Option value="Chờ kí thu tôi">Chờ kí thu tôi</Option>
              </Select>
            </Form.Item>
          </div>
        </div>

        <Divider />

        <div className="mb-6">
          <div className="border-l-4 border-blue-500 pl-3 mb-4">
            <h3 className="text-lg font-semibold text-gray-800 m-0">Dịch vụ sử dụng</h3>
            <p className="text-sm text-gray-500 m-0">Cập nhật thông tin dịch vụ</p>
          </div>

          <Space direction="vertical" className="w-full" size="large">
            {/* Tiền điện */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start gap-3 mb-3">
                <Checkbox 
                  checked={tienDienEnabled}
                  onChange={(e) => setTienDienEnabled(e.target.checked)}
                />
                <div className="flex-1">
                  <div className="font-semibold text-base">Tiền điện</div>
                </div>
              </div>
              {tienDienEnabled && (
                <div className="grid grid-cols-2 gap-3 ml-7">
                  <Form.Item label="Chỉ số hiện tại" name="tienDienChiSo" className="m-0">
                    <InputNumber min={0} className="w-full" />
                  </Form.Item>
                  <Form.Item label="Giá (đ/KWh)" name="tienDienGia" className="m-0">
                    <InputNumber min={0} className="w-full" />
                  </Form.Item>
                </div>
              )}
            </div>

            {/* Tiền nước */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start gap-3 mb-3">
                <Checkbox 
                  checked={tienNuocEnabled}
                  onChange={(e) => setTienNuocEnabled(e.target.checked)}
                />
                <div className="flex-1">
                  <div className="font-semibold text-base">Tiền nước</div>
                </div>
              </div>
              {tienNuocEnabled && (
                <div className="grid grid-cols-2 gap-3 ml-7">
                  <Form.Item label="Chỉ số hiện tại" name="tienNuocChiSo" className="m-0">
                    <InputNumber min={0} className="w-full" />
                  </Form.Item>
                  <Form.Item label="Giá (đ/Khối)" name="tienNuocGia" className="m-0">
                    <InputNumber min={0} className="w-full" />
                  </Form.Item>
                </div>
              )}
            </div>

            {/* Tiền rác */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start gap-3 mb-3">
                <Checkbox 
                  checked={tienRacEnabled}
                  onChange={(e) => setTienRacEnabled(e.target.checked)}
                />
                <div className="flex-1">
                  <div className="font-semibold text-base">Tiền rác</div>
                </div>
              </div>
              {tienRacEnabled && (
                <div className="grid grid-cols-2 gap-3 ml-7">
                  <Form.Item label="Số lượng" name="tienRacSoLuong" className="m-0">
                    <InputNumber min={0} className="w-full" />
                  </Form.Item>
                  <Form.Item label="Giá (đ/Tháng)" name="tienRacGia" className="m-0">
                    <InputNumber min={0} className="w-full" />
                  </Form.Item>
                </div>
              )}
            </div>
          </Space>
        </div>
      </Form>
    </Drawer>
  );
};

export default EditRoomDrawer;

