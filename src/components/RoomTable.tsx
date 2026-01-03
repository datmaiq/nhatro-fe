import React, { useState } from 'react';
import { Table, Button, Tag, Dropdown, InputNumber, Select, Space, Tooltip } from 'antd';
import { MoreOutlined, UserOutlined, EditOutlined, DeleteOutlined, SaveOutlined, CloseOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import type { MenuProps } from 'antd';
import type { Room } from '../types';
import { useUpdateRoom } from '../hooks/useRooms';

const { Option } = Select;

type RoomTableProps = {
  rooms: Room[];
  onEdit?: (room: Room) => void;
  onDelete?: (roomId: string) => void;
  canEdit?: boolean;
  canDelete?: boolean;
};

const RoomTable: React.FC<RoomTableProps> = ({ rooms, onEdit, onDelete, canEdit = true, canDelete = true }) => {
  const [editingKey, setEditingKey] = useState<string>('');
  const [editingData, setEditingData] = useState<Partial<Room>>({});
  
  const updateRoomMutation = useUpdateRoom();

  const isEditing = (record: Room) => (record._id || record.id) === editingKey;

  const edit = (record: Room) => {
    setEditingKey(record._id || record.id || '');
    setEditingData({
      giaThue: record.giaThue,
      dienTich: record.dienTich,
      tinhTrang: record.tinhTrang,
      soLuongKhach: record.soLuongKhach,
      mucGiaTienCoc: record.mucGiaTienCoc,
      tienNo: record.tienNo,
    });
  };

  const cancel = () => {
    setEditingKey('');
    setEditingData({});
  };

  // Handle keyboard shortcuts
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (editingKey) {
        if (e.key === 'Escape') {
          cancel();
        } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
          const record = rooms.find(r => (r._id || r.id) === editingKey);
          if (record) save(record);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editingKey, rooms]);

  const save = async (record: Room) => {
    try {
      await updateRoomMutation.mutateAsync({
        id: record._id || record.id || '',
        data: editingData,
      });
      setEditingKey('');
      setEditingData({});
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  const getMenuItems = (room: Room): MenuProps['items'] => {
    const items: MenuProps['items'] = [];

    if (canEdit && onEdit) {
      items.push({
        key: 'edit-full',
        label: 'Chỉnh sửa chi tiết',
        icon: <EditOutlined />,
        onClick: () => onEdit(room),
      });
    }

    if (canDelete && onDelete) {
      if (items.length > 0) {
        items.push({ type: 'divider' });
      }
      items.push({
        key: 'delete',
        label: 'Xóa',
        icon: <DeleteOutlined />,
        danger: true,
        onClick: () => {
          if (window.confirm('Bạn có chắc chắn muốn xóa phòng này?')) {
            onDelete(room._id || room.id || '');
          }
        },
      });
    }

    return items;
  };

  const columns: ColumnsType<Room> = [
    {
      title: 'Tên phòng',
      dataIndex: 'tenPhong',
      key: 'tenPhong',
      width: 130,
      fixed: 'left' as const,
      render: (text) => (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
            {text.charAt(text.length - 1)}
          </div>
          <span className="font-medium text-sm">{text}</span>
        </div>
      ),
    },
    {
      title: 'Nhóm',
      dataIndex: 'nhom',
      key: 'nhom',
      width: 100,
      responsive: ['md'] as any,
    },
    {
      title: 'Diện tích',
      dataIndex: 'dienTich',
      key: 'dienTich',
      width: 90,
      responsive: ['lg'] as any,
      render: (value, record) => {
        const editable = isEditing(record);
        return editable ? (
          <InputNumber
            min={0}
            value={editingData.dienTich}
            onChange={(val) => setEditingData({ ...editingData, dienTich: val || 0 })}
            className="w-full"
            size="small"
          />
        ) : (
          <span className="text-sm">{value}m²</span>
        );
      },
    },
    {
      title: 'Giá thuê',
      dataIndex: 'giaThue',
      key: 'giaThue',
      width: 130,
      render: (value, record) => {
        const editable = isEditing(record);
        return editable ? (
          <InputNumber
            min={0}
            value={editingData.giaThue}
            onChange={(val) => setEditingData({ ...editingData, giaThue: val || 0 })}
            className="w-full"
            size="small"
            formatter={(val) => `${val}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          />
        ) : (
          <div>
            <div className="font-semibold text-sm">{(value / 1000000).toFixed(1)}tr</div>
            <div className="text-xs text-gray-400">{value.toLocaleString('vi-VN')}đ</div>
          </div>
        );
      },
    },
    {
      title: 'Cọc',
      dataIndex: 'mucGiaTienCoc',
      key: 'mucGiaTienCoc',
      width: 100,
      responsive: ['xl'] as any,
      render: (value, record) => {
        const editable = isEditing(record);
        return editable ? (
          <InputNumber
            min={0}
            value={editingData.mucGiaTienCoc}
            onChange={(val) => setEditingData({ ...editingData, mucGiaTienCoc: val || 0 })}
            className="w-full"
            size="small"
          />
        ) : (
          <span className="text-sm">{(value / 1000000).toFixed(1)}tr</span>
        );
      },
    },
    {
      title: 'Nợ',
      dataIndex: 'tienNo',
      key: 'tienNo',
      width: 90,
      responsive: ['xl'] as any,
      render: (value, record) => {
        const editable = isEditing(record);
        return editable ? (
          <InputNumber
            min={0}
            value={editingData.tienNo}
            onChange={(val) => setEditingData({ ...editingData, tienNo: val || 0 })}
            className="w-full"
            size="small"
          />
        ) : (
          <span className="text-sm">{value > 0 ? `${(value / 1000000).toFixed(1)}tr` : '0'}</span>
        );
      },
    },
    {
      title: 'Khách',
      key: 'khachThue',
      width: 80,
      responsive: ['lg'] as any,
      render: (_, record) => {
        const editable = isEditing(record);
        return editable ? (
          <InputNumber
            min={0}
            value={editingData.soLuongKhach}
            onChange={(val) => setEditingData({ ...editingData, soLuongKhach: val || 0 })}
            className="w-full"
            size="small"
          />
        ) : (
          <div className="flex items-center gap-1 text-sm">
            <UserOutlined className="text-gray-400 text-xs" />
            <span>{record.soLuongKhach}</span>
          </div>
        );
      },
    },
    {
      title: 'Ngày HĐ',
      dataIndex: 'ngayLapHoaDon',
      key: 'ngayLapHoaDon',
      width: 80,
      responsive: ['xxl'] as any,
      render: (value) => <span className="text-sm">{value}</span>,
    },
    {
      title: 'Chu kỳ',
      dataIndex: 'chuKyThuTien',
      key: 'chuKyThuTien',
      width: 80,
      responsive: ['xxl'] as any,
      render: (value) => <span className="text-sm">{value}</span>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'tinhTrang',
      key: 'tinhTrang',
      width: 110,
      render: (value, record) => {
        const editable = isEditing(record);
        return editable ? (
          <Select
            value={editingData.tinhTrang}
            onChange={(val) => setEditingData({ ...editingData, tinhTrang: val })}
            className="w-full"
            size="small"
          >
            <Option value="Đang trống">Đang trống</Option>
            <Option value="Chờ kí thu tôi">Chờ kí</Option>
            <Option value="Đã thuê">Đã thuê</Option>
          </Select>
        ) : (
          <Tag 
            color={value === 'Đang trống' ? 'orange' : value === 'Đã thuê' ? 'green' : 'blue'} 
            className="text-xs"
          >
            {value === 'Chờ kí thu tôi' ? 'Chờ kí' : value}
          </Tag>
        );
      },
    },
    {
      title: '',
      key: 'actions',
      width: 40,
      fixed: 'right' as const,
      render: (_, record) => {
        const editable = isEditing(record);
        return editable ? (
          <Space size={2}>
            <Tooltip title="Lưu (Enter)">
              <Button
                type="primary"
                size="small"
                icon={<SaveOutlined className="text-xs" />}
                onClick={() => save(record)}
                loading={updateRoomMutation.isPending}
                className="bg-blue-500 !px-1 !min-w-0 w-7 h-7"
              />
            </Tooltip>
            <Tooltip title="Hủy (Esc)">
              <Button
                size="small"
                icon={<CloseOutlined className="text-xs" />}
                onClick={cancel}
                className="!px-1 !min-w-0 w-7 h-7"
              />
            </Tooltip>
          </Space>
        ) : (
          <Dropdown menu={{ items: getMenuItems(record) }} trigger={['click']} placement="bottomRight">
            <Button type="text" icon={<MoreOutlined className="text-base" />} size="small" className="!px-0 !min-w-0 w-8" />
          </Dropdown>
        );
      },
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <Table
        columns={columns}
        dataSource={rooms}
        rowKey={(record) => record._id || record.id || ''}
        scroll={{ x: 900 }}
        size="small"
        pagination={{
          pageSize: 20,
          showSizeChanger: true,
          showTotal: (total) => `Tổng ${total}`,
          responsive: true,
        }}
        rowClassName={(record) => 
          isEditing(record) ? 'bg-blue-50' : 'hover:bg-gray-50 cursor-pointer'
        }
        onRow={(record) => ({
          onDoubleClick: () => {
            if (!isEditing(record) && canEdit) {
              edit(record);
            }
          },
        })}
      />
    </div>
  );
};

export default RoomTable;
