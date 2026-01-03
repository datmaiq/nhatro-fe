import React, { useState } from 'react';
import { Modal, Form, Input, Select, InputNumber, Button, Space, message, Divider } from 'antd';
import { PlusOutlined, DeleteOutlined, CopyOutlined } from '@ant-design/icons';
import { useCreateRoom } from '../hooks/useRooms';
import type { Room } from '../types';

const { Option } = Select;

type RoomFormData = Omit<Room, 'id' | '_id' | 'createdAt' | 'updatedAt'>;

type BulkAddRoomsModalProps = {
  open: boolean;
  onClose: () => void;
};

const BulkAddRoomsModal: React.FC<BulkAddRoomsModalProps> = ({ open, onClose }) => {
  const [rooms, setRooms] = useState<RoomFormData[]>([
    createEmptyRoom(),
  ]);

  const createRoomMutation = useCreateRoom();

  function createEmptyRoom(): RoomFormData {
    return {
      tenPhong: '',
      nhom: 'Tầng trệt',
      dienTich: 15,
      giaThue: 2000000,
      mucGiaTienCoc: 0,
      tienNo: 0,
      khachThue: 'Tất cả',
      soLuongKhach: 0,
      ngayLapHoaDon: 'Ngày 1',
      chuKyThuTien: '1 tháng',
      ngayVaoO: '',
      thoiHanHopDong: '',
      tinhTrang: 'Đang trống',
      taiChinh: 'Chưa thu lần nào',
      dichVu: {
        tienDien: { enabled: true, chiSo: 0, gia: 1700 },
        tienNuoc: { enabled: true, chiSo: 0, gia: 18000 },
        tienRac: { enabled: true, soLuong: 0, gia: 15000 },
      },
    };
  }

  const handleAddRoom = () => {
    setRooms([...rooms, createEmptyRoom()]);
  };

  const handleRemoveRoom = (index: number) => {
    if (rooms.length === 1) {
      message.warning('Phải có ít nhất 1 phòng');
      return;
    }
    setRooms(rooms.filter((_, i) => i !== index));
  };

  const handleDuplicateRoom = (index: number) => {
    const roomToDuplicate = { ...rooms[index] };
    const newRooms = [...rooms];
    newRooms.splice(index + 1, 0, roomToDuplicate);
    setRooms(newRooms);
  };

  const handleChange = (index: number, field: string, value: any) => {
    const newRooms = [...rooms];
    const keys = field.split('.');
    
    if (keys.length === 1) {
      (newRooms[index] as any)[field] = value;
    } else {
      // Handle nested fields
      let obj: any = newRooms[index];
      for (let i = 0; i < keys.length - 1; i++) {
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
    }
    
    setRooms(newRooms);
  };

  const handleSubmit = async () => {
    // Validate
    const invalidRooms = rooms.filter(room => !room.tenPhong.trim());
    if (invalidRooms.length > 0) {
      message.error('Vui lòng nhập tên cho tất cả các phòng');
      return;
    }

    try {
      // Create all rooms
      const promises = rooms.map(room => createRoomMutation.mutateAsync(room));
      await Promise.all(promises);
      
      message.success(`Đã thêm ${rooms.length} phòng thành công`);
      setRooms([createEmptyRoom()]);
      onClose();
    } catch (error) {
      message.error('Có lỗi xảy ra khi thêm phòng');
      console.error(error);
    }
  };

  const handleClose = () => {
    setRooms([createEmptyRoom()]);
    onClose();
  };

  return (
    <Modal
      title={
        <div className="flex items-center gap-2">
          <span className="text-lg md:text-xl">📦</span>
          <span className="text-base md:text-xl font-semibold">
            <span className="hidden sm:inline">Thêm nhiều phòng cùng lúc</span>
            <span className="sm:hidden">Thêm nhiều phòng</span>
          </span>
        </div>
      }
      open={open}
      onCancel={handleClose}
      width="95%"
      style={{ maxWidth: 1000 }}
      footer={
        <div className="flex justify-between items-center">
          <Button 
            type="dashed" 
            icon={<PlusOutlined />}
            onClick={handleAddRoom}
          >
            Thêm phòng mới
          </Button>
          <Space>
            <Button onClick={handleClose}>
              Hủy
            </Button>
            <Button 
              type="primary" 
              onClick={handleSubmit}
              loading={createRoomMutation.isPending}
              className="bg-green-500 hover:bg-green-600"
            >
              Thêm {rooms.length} phòng
            </Button>
          </Space>
        </div>
      }
    >
      <div className="max-h-[600px] overflow-y-auto pr-2">
        {rooms.map((room, index) => (
          <div key={index} className="mb-6 p-4 border rounded-lg bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-base font-semibold m-0">
                Phòng #{index + 1}
              </h4>
              <Space>
                <Button 
                  size="small"
                  icon={<CopyOutlined />}
                  onClick={() => handleDuplicateRoom(index)}
                >
                  Nhân bản
                </Button>
                <Button 
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleRemoveRoom(index)}
                  disabled={rooms.length === 1}
                >
                  Xóa
                </Button>
              </Space>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Tên phòng <span className="text-red-500">*</span>
                </label>
                <Input
                  placeholder="VD: Phòng 101"
                  value={room.tenPhong}
                  onChange={(e) => handleChange(index, 'tenPhong', e.target.value)}
                  status={!room.tenPhong.trim() ? 'error' : ''}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Tầng/dãy</label>
                <Select
                  className="w-full"
                  value={room.nhom}
                  onChange={(value) => handleChange(index, 'nhom', value)}
                >
                  <Option value="Tầng trệt">Tầng trệt</Option>
                  <Option value="Tầng 1">Tầng 1</Option>
                  <Option value="Tầng 2">Tầng 2</Option>
                  <Option value="Tầng 3">Tầng 3</Option>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Diện tích (m²)</label>
                <InputNumber
                  className="w-full"
                  min={0}
                  value={room.dienTich}
                  onChange={(value) => handleChange(index, 'dienTich', value || 0)}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Giá thuê (đ)</label>
                <InputNumber
                  className="w-full"
                  min={0}
                  value={room.giaThue}
                  onChange={(value) => handleChange(index, 'giaThue', value || 0)}
                  formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Tiền cọc (đ)</label>
                <InputNumber
                  className="w-full"
                  min={0}
                  value={room.mucGiaTienCoc}
                  onChange={(value) => handleChange(index, 'mucGiaTienCoc', value || 0)}
                  formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Tình trạng</label>
                <Select
                  className="w-full"
                  value={room.tinhTrang}
                  onChange={(value) => handleChange(index, 'tinhTrang', value)}
                >
                  <Option value="Đang trống">Đang trống</Option>
                  <Option value="Chờ kí thu tôi">Chờ kí thu tôi</Option>
                  <Option value="Đã thuê">Đã thuê</Option>
                </Select>
              </div>
            </div>

            {index < rooms.length - 1 && <Divider className="my-4" />}
          </div>
        ))}
      </div>
    </Modal>
  );
};

export default BulkAddRoomsModal;

