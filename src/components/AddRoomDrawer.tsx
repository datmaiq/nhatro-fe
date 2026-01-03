import React, { useState } from 'react';
import { Drawer, Form, Input, Select, InputNumber, Checkbox, Button, Space, Divider } from 'antd';
import { CloseOutlined, PlusOutlined } from '@ant-design/icons';
import { useCreateRoom } from '../hooks/useRooms';
import type { Room } from '../types';

const { Option } = Select;

type AddRoomDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const AddRoomDrawer: React.FC<AddRoomDrawerProps> = ({ open, onClose }) => {
  const [form] = Form.useForm();
  const [tienDienEnabled, setTienDienEnabled] = useState(false);
  const [tienNuocEnabled, setTienNuocEnabled] = useState(false);
  const [tienRacEnabled, setTienRacEnabled] = useState(false);

  const createRoomMutation = useCreateRoom();

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      
      const newRoom: Omit<Room, 'id' | '_id'> = {
        tenPhong: values.tenPhong,
        nhom: values.nhom,
        dienTich: values.dienTich,
        giaThue: values.giaThue,
        mucGiaTienCoc: 0,
        tienNo: 0,
        khachThue: values.khachThue,
        soLuongKhach: 0,
        ngayLapHoaDon: values.ngayLapHoaDon,
        chuKyThuTien: values.chuKyThuTien,
        ngayVaoO: '',
        thoiHanHopDong: '',
        tinhTrang: 'Đang trống',
        taiChinh: 'Chưa thu lần nào',
        dichVu: {
          tienDien: {
            enabled: tienDienEnabled,
            chiSo: tienDienEnabled ? values.tienDienChiSo : 0,
            gia: 1700,
          },
          tienNuoc: {
            enabled: tienNuocEnabled,
            chiSo: tienNuocEnabled ? values.tienNuocChiSo : 0,
            gia: 18000,
          },
          tienRac: {
            enabled: tienRacEnabled,
            soLuong: tienRacEnabled ? values.tienRacSoLuong : 0,
            gia: 15000,
          },
        },
      };

      await createRoomMutation.mutateAsync(newRoom);
      
      // Reset form and close drawer on success
      form.resetFields();
      setTienDienEnabled(false);
      setTienNuocEnabled(false);
      setTienRacEnabled(false);
      onClose();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleClose = () => {
    form.resetFields();
    setTienDienEnabled(false);
    setTienNuocEnabled(false);
    setTienRacEnabled(false);
    onClose();
  };

  return (
    <Drawer
      title={
        <div className="flex items-center gap-2 md:gap-3">
          <div className="flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-green-100 rounded-full">
            <span className="text-xl md:text-2xl">📦</span>
          </div>
          <span className="text-lg md:text-xl font-semibold">Thêm phòng</span>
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
            disabled={createRoomMutation.isPending}
          >
            Đóng
          </Button>
          <Button 
            type="primary" 
            size="large" 
            icon={<PlusOutlined />} 
            onClick={handleSubmit}
            loading={createRoomMutation.isPending}
            className="bg-green-500 hover:bg-green-600 px-8"
          >
            Thêm phòng
          </Button>
        </div>
      }
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{
          nhom: 'Tầng trệt',
          dienTich: 15,
          ngayLapHoaDon: 'Ngày 1',
          chuKyThuTien: '1 tháng',
          khachThue: 'Tất cả',
        }}
      >
        <div className="mb-6">
          <div className="border-l-4 border-green-500 pl-3 mb-2">
            <h3 className="text-lg font-semibold text-gray-800 m-0">Thông tin phòng</h3>
            <p className="text-sm text-gray-500 m-0">Nhập các thông tin cơ bản của phòng</p>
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
              label={<span>Tầng/dãy <span className="text-red-500">*</span></span>}
              name="nhom"
            >
              <Select size="large" placeholder="Tầng trệt">
                <Option value="Tầng trệt">Tầng trệt</Option>
                <Option value="Tầng 1">Tầng 1</Option>
                <Option value="Tầng 2">Tầng 2</Option>
                <Option value="Tầng 3">Tầng 3</Option>
              </Select>
            </Form.Item>

            <Form.Item
              label={<span>Diện tích (m2) <span className="text-red-500">*</span></span>}
              name="dienTich"
              rules={[{ required: true, message: 'Vui lòng nhập diện tích' }]}
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
                placeholder="15"
              />
            </Form.Item>

            <Form.Item
              label={<span>Giá thuê (đ) <span className="text-red-500">*</span></span>}
              name="giaThue"
              rules={[{ required: true, message: 'Vui lòng nhập giá thuê' }]}
            >
              <InputNumber 
                className="w-full" 
                size="large" 
                min={0}
                placeholder="Nhập giá thuê"
              />
            </Form.Item>

            <Form.Item
              label="Ngày lập hóa đơn hàng tháng"
              name="ngayLapHoaDon"
            >
              <Select size="large">
                {Array.from({ length: 31 }, (_, i) => (
                  <Option key={i + 1} value={`Ngày ${i + 1}`}>Ngày {i + 1}</Option>
                ))}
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
          </div>
        </div>

        <Divider />

        <div className="mb-6">
          <div className="border-l-4 border-green-500 pl-3 mb-4">
            <h3 className="text-lg font-semibold text-gray-800 m-0">Dịch vụ sử dụng</h3>
            <p className="text-sm text-gray-500 m-0">Thêm dịch vụ sử dụng như: điện, nước, rác, wifi...</p>
          </div>

          <Space direction="vertical" className="w-full" size="large">
            {/* Tiền điện */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Checkbox 
                    checked={tienDienEnabled}
                    onChange={(e) => setTienDienEnabled(e.target.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-base">Tiền điện</div>
                    <div className="text-sm text-gray-500">Giá: <span className="font-medium">1.700đ / KWh</span></div>
                  </div>
                </div>
                {tienDienEnabled && (
                  <div className="flex items-center gap-2">
                    <Form.Item name="tienDienChiSo" className="m-0" initialValue={0}>
                      <InputNumber 
                        min={0}
                        placeholder="0"
                        className="w-32"
                      />
                    </Form.Item>
                    <div className="bg-gray-200 px-4 py-2 rounded text-sm">
                      Chỉ số hiện tại
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tiền nước */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Checkbox 
                    checked={tienNuocEnabled}
                    onChange={(e) => setTienNuocEnabled(e.target.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-base">Tiền nước</div>
                    <div className="text-sm text-gray-500">Giá: <span className="font-medium">18.000đ / Khối</span></div>
                  </div>
                </div>
                {tienNuocEnabled && (
                  <div className="flex items-center gap-2">
                    <Form.Item name="tienNuocChiSo" className="m-0" initialValue={0}>
                      <InputNumber 
                        min={0}
                        placeholder="0"
                        className="w-32"
                      />
                    </Form.Item>
                    <div className="bg-gray-200 px-4 py-2 rounded text-sm">
                      Chỉ số hiện tại
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Tiền rác */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3 flex-1">
                  <Checkbox 
                    checked={tienRacEnabled}
                    onChange={(e) => setTienRacEnabled(e.target.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-base">Tiền rác</div>
                    <div className="text-sm text-gray-500">Giá: <span className="font-medium">15.000đ / Tháng</span></div>
                  </div>
                </div>
                {tienRacEnabled && (
                  <div className="flex items-center gap-2">
                    <Form.Item name="tienRacSoLuong" className="m-0" initialValue={0}>
                      <InputNumber 
                        min={0}
                        placeholder="0"
                        className="w-32"
                      />
                    </Form.Item>
                    <div className="bg-gray-200 px-4 py-2 rounded text-sm">
                      Tháng
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Space>
        </div>
      </Form>
    </Drawer>
  );
};

export default AddRoomDrawer;
