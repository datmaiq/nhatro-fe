import React from 'react';
import { Button, Layout, Typography, Space, Spin, Dropdown, Avatar } from 'antd';
import { 
  PlusOutlined, 
  HomeOutlined, 
  ReloadOutlined, 
  DownOutlined,
  LogoutOutlined,
  UserOutlined 
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import AddRoomDrawer from '../components/AddRoomDrawer';
import EditRoomDrawer from '../components/EditRoomDrawer';
import BulkAddRoomsModal from '../components/BulkAddRoomsModal';
import RoomTable from '../components/RoomTable';
import { useRooms, useDeleteRoom } from '../hooks/useRooms';
import { useAuth } from '../contexts/AuthContext';
import type { Room } from '../types';
import type { MenuProps } from 'antd';

const { Header, Content } = Layout;
const { Title } = Typography;

export const DashboardPage: React.FC = () => {
  const [addDrawerOpen, setAddDrawerOpen] = React.useState(false);
  const [editDrawerOpen, setEditDrawerOpen] = React.useState(false);
  const [bulkAddModalOpen, setBulkAddModalOpen] = React.useState(false);
  const [selectedRoom, setSelectedRoom] = React.useState<Room | null>(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // React Query hooks
  const { data: rooms = [], isLoading, refetch, isFetching } = useRooms();
  const deleteRoomMutation = useDeleteRoom();

  const handleDeleteRoom = (roomId: string) => {
    deleteRoomMutation.mutate(roomId);
  };

  const handleEditRoom = (room: Room) => {
    setSelectedRoom(room);
    setEditDrawerOpen(true);
  };

  const handleRefresh = () => {
    refetch();
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const addMenuItems: MenuProps['items'] = [
    {
      key: 'single',
      label: 'Thêm 1 phòng',
      icon: <PlusOutlined />,
      onClick: () => setAddDrawerOpen(true),
    },
    {
      key: 'bulk',
      label: 'Thêm nhiều phòng',
      icon: <PlusOutlined />,
      onClick: () => setBulkAddModalOpen(true),
    },
  ];

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: (
        <div>
          <div className="font-semibold">{user?.email}</div>
          <div className="text-xs text-gray-500 capitalize">{user?.role}</div>
        </div>
      ),
      disabled: true,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: 'Đăng xuất',
      icon: <LogoutOutlined />,
      onClick: handleLogout,
      danger: true,
    },
  ];

  // Check permissions
  const canCreate = user?.role === 'admin' || user?.role === 'manager';
  const canDelete = user?.role === 'admin';

  return (
    <Layout className="min-h-screen bg-gray-50">
      <Header className="bg-white shadow-sm px-4 md:px-8 flex items-center justify-between h-auto py-3 md:py-0">
        <Space align="center" size="small">
          <HomeOutlined className="text-xl md:text-2xl text-blue-500" />
          <Title level={3} className="m-0 text-base md:text-xl">
            Quản lý Nhà trọ
          </Title>
        </Space>
        <Space size="small">
          <Button
            size="middle"
            icon={<ReloadOutlined spin={isFetching} />}
            onClick={handleRefresh}
            loading={isFetching}
            className="hidden sm:inline-flex"
          >
            Làm mới
          </Button>
          <Button
            size="middle"
            icon={<ReloadOutlined spin={isFetching} />}
            onClick={handleRefresh}
            loading={isFetching}
            className="sm:hidden"
          />
          {canCreate && (
            <Dropdown menu={{ items: addMenuItems }} trigger={['click']}>
              <Button
                type="primary"
                size="middle"
                icon={<PlusOutlined />}
                className="bg-green-500 hover:bg-green-600"
              >
                <span className="hidden sm:inline">Thêm phòng</span>
                <span className="sm:hidden">Thêm</span>
                <DownOutlined className="text-xs ml-1" />
              </Button>
            </Dropdown>
          )}
          <Dropdown menu={{ items: userMenuItems }} trigger={['click']}>
            <Button
              type="text"
              size="middle"
              className="flex items-center gap-2"
            >
              <Avatar size="small" icon={<UserOutlined />} className="bg-blue-500" />
              <span className="hidden md:inline">{user?.email}</span>
              <DownOutlined className="text-xs" />
            </Button>
          </Dropdown>
        </Space>
      </Header>

      <Content className="p-3 md:p-6 lg:p-8">
        <div className="mb-4 md:mb-6">
          <div className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
            <div className="flex-1">
              <Title level={4} className="text-gray-700 m-0 text-base md:text-lg">
                Danh sách phòng ({rooms.length})
              </Title>
              <p className="text-gray-500 mt-1 text-xs md:text-sm">
                <span className="hidden md:inline">
                  💡 <span className="font-medium">Double-click</span> vào dòng để chỉnh sửa nhanh • 
                  Click menu để chỉnh sửa chi tiết hoặc xóa
                </span>
                <span className="md:hidden">
                  💡 Double-click để sửa nhanh
                </span>
              </p>
            </div>
            <div className="text-xs md:text-sm text-gray-500 bg-green-50 px-3 py-2 rounded-lg">
              <span className="hidden sm:inline">Tổng doanh thu: </span>
              <span className="font-semibold text-green-600">
                {(rooms.reduce((sum, room) => sum + room.giaThue, 0) / 1000000).toFixed(1)}tr
              </span>
              <span className="hidden lg:inline text-gray-400 ml-2">
                ({rooms.reduce((sum, room) => sum + room.giaThue, 0).toLocaleString('vi-VN')}đ)
              </span>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Spin size="large" tip="Đang tải dữ liệu..." />
          </div>
        ) : (
          <RoomTable 
            rooms={rooms} 
            onEdit={handleEditRoom}
            onDelete={handleDeleteRoom}
            canEdit={canCreate}
            canDelete={canDelete}
          />
        )}
      </Content>

      {/* Add Single Room Drawer */}
      {canCreate && (
        <AddRoomDrawer
          open={addDrawerOpen}
          onClose={() => setAddDrawerOpen(false)}
        />
      )}

      {/* Edit Room Drawer */}
      {canCreate && (
        <EditRoomDrawer
          open={editDrawerOpen}
          onClose={() => {
            setEditDrawerOpen(false);
            setSelectedRoom(null);
          }}
          room={selectedRoom}
        />
      )}

      {/* Bulk Add Rooms Modal */}
      {canCreate && (
        <BulkAddRoomsModal
          open={bulkAddModalOpen}
          onClose={() => setBulkAddModalOpen(false)}
        />
      )}
    </Layout>
  );
};

