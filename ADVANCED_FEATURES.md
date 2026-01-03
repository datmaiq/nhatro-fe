# 🚀 Advanced Features - Tính năng Nâng cao

## ✅ Tính năng đã thêm

### 1. **Inline Editing** - Chỉnh sửa nhanh trong bảng ⚡

Chỉnh sửa trực tiếp các field quan trọng ngay trong bảng mà không cần mở modal.

**Cách sử dụng:**
1. **Double-click** vào bất kỳ dòng nào trong bảng
2. Các field sau có thể edit inline:
   - ✅ Diện tích (m²)
   - ✅ Giá thuê
   - ✅ Tiền cọc
   - ✅ Tiền nợ
   - ✅ Số lượng khách
   - ✅ Tình trạng (dropdown)
3. Click "Lưu" hoặc "Hủy"

**Features:**
- ✅ **Double-click to edit** - Nhanh chóng và trực quan
- ✅ Optimistic updates
- ✅ Row highlight khi đang edit
- ✅ Hover effect để biết row có thể click
- ✅ Validate trước khi save
- ✅ Auto rollback nếu error

**Code:**
```typescript
// RoomTable.tsx
const [editingKey, setEditingKey] = useState('');
const updateRoomMutation = useUpdateRoom();

// Double-click handler
onRow={(record) => ({
  onDoubleClick: () => {
    if (!isEditing(record)) {
      edit(record);
    }
  },
})}

const save = async (record: Room) => {
  await updateRoomMutation.mutateAsync({
    id: record._id || record.id || '',
    data: editingData,
  });
  setEditingKey('');
};
```

---

### 2. **Full Edit Drawer** - Chỉnh sửa chi tiết 📝

Modal/Drawer đầy đủ để update TẤT CẢ các fields của room.

**Component:** `EditRoomDrawer.tsx`

**Fields có thể update:**

**Thông tin cơ bản:**
- ✅ Tên phòng
- ✅ Tầng/dãy
- ✅ Diện tích
- ✅ Giá thuê
- ✅ Mức giá tiền cọc
- ✅ Tiền nợ
- ✅ Số lượng khách

**Thông tin hợp đồng:**
- ✅ Ngày lập hóa đơn
- ✅ Chu kỳ thu tiền
- ✅ Ưu tiên người thuê
- ✅ Ngày vào ở
- ✅ Thời hạn hợp đồng
- ✅ Tình trạng
- ✅ Tài chính

**Dịch vụ:**
- ✅ Tiền điện (enable/disable, chỉ số, giá)
- ✅ Tiền nước (enable/disable, chỉ số, giá)
- ✅ Tiền rác (enable/disable, số lượng, giá)

**Cách sử dụng:**
1. Click menu 3 chấm ở cuối row
2. Chọn "Chỉnh sửa chi tiết"
3. Form đầy đủ hiện ra với dữ liệu current
4. Sửa bất kỳ field nào
5. Click "Lưu thay đổi"

**Features:**
- ✅ Auto-populate với dữ liệu hiện tại
- ✅ Validation đầy đủ
- ✅ React Query optimistic updates
- ✅ Toast notifications
- ✅ Loading states

**Code:**
```typescript
// EditRoomDrawer.tsx
const EditRoomDrawer: React.FC<EditRoomDrawerProps> = ({ open, onClose, room }) => {
  const updateRoomMutation = useUpdateRoom();
  
  useEffect(() => {
    if (room) {
      form.setFieldsValue({
        tenPhong: room.tenPhong,
        nhom: room.nhom,
        // ... tất cả fields
      });
    }
  }, [room]);
  
  const handleSubmit = async () => {
    const values = await form.validateFields();
    await updateRoomMutation.mutateAsync({
      id: room._id || room.id || '',
      data: updatedRoom,
    });
    onClose();
  };
};
```

---

### 3. **Bulk Add Rooms** - Thêm nhiều phòng cùng lúc 🏢

Thêm nhiều phòng cùng lúc với interface thân thiện.

**Component:** `BulkAddRoomsModal.tsx`

**Features:**
- ✅ Thêm unlimited số lượng phòng
- ✅ Form compact cho mỗi phòng
- ✅ Nhân bản phòng (duplicate)
- ✅ Xóa phòng khỏi list
- ✅ Validation real-time
- ✅ Submit tất cả cùng lúc
- ✅ Progress tracking

**Cách sử dụng:**
1. Click dropdown "Thêm phòng"
2. Chọn "Thêm nhiều phòng"
3. Điền thông tin phòng đầu tiên
4. Click "Thêm phòng mới" để thêm row mới
5. Hoặc click "Nhân bản" để copy thông tin
6. Click "Thêm X phòng" để submit

**Fields trong Bulk Add:**
- Tên phòng (required)
- Tầng/dãy
- Diện tích
- Giá thuê
- Tiền cọc
- Tình trạng

**Code:**
```typescript
// BulkAddRoomsModal.tsx
const [rooms, setRooms] = useState([createEmptyRoom()]);

const handleSubmit = async () => {
  const promises = rooms.map(room => 
    createRoomMutation.mutateAsync(room)
  );
  await Promise.all(promises);
  message.success(`Đã thêm ${rooms.length} phòng`);
};

const handleDuplicateRoom = (index: number) => {
  const roomToDuplicate = { ...rooms[index] };
  const newRooms = [...rooms];
  newRooms.splice(index + 1, 0, roomToDuplicate);
  setRooms(newRooms);
};
```

---

## 🎯 So sánh các phương thức Update

| Feature | Inline Edit | Full Edit Drawer |
|---------|-------------|------------------|
| **Tốc độ** | ⚡ Nhanh nhất | 🔄 Trung bình |
| **Số fields** | 6 fields | Tất cả fields |
| **Use case** | Quick updates | Comprehensive edits |
| **UX** | Minimal | Detailed |
| **Validation** | Basic | Full |

### Khi nào dùng gì?

**Inline Edit:**
- ✅ Cập nhật giá nhanh
- ✅ Đổi tình trạng
- ✅ Sửa số liệu nhỏ
- ✅ Cần tốc độ

**Full Edit:**
- ✅ Cập nhật đầy đủ thông tin
- ✅ Sửa dịch vụ
- ✅ Thay đổi hợp đồng
- ✅ Cần kiểm soát chi tiết

---

## 🎨 User Experience Improvements

### 1. **Dropdown Add Menu**

```typescript
// App.tsx
const addMenuItems = [
  {
    key: 'single',
    label: 'Thêm 1 phòng',
    onClick: () => setAddDrawerOpen(true),
  },
  {
    key: 'bulk',
    label: 'Thêm nhiều phòng',
    onClick: () => setBulkAddModalOpen(true),
  },
];
```

### 2. **Revenue Summary**

Tổng doanh thu dự kiến hiển thị ở header:

```typescript
<div className="text-sm text-gray-500">
  Tổng doanh thu dự kiến: 
  <span className="font-semibold text-green-600">
    {rooms.reduce((sum, room) => sum + room.giaThue, 0).toLocaleString('vi-VN')} đ
  </span>
</div>
```

### 3. **Row Highlighting**

Row đang edit sẽ có background màu xanh nhạt:

```typescript
rowClassName={(record) => 
  isEditing(record) ? 'bg-blue-50' : ''
}
```

### 4. **Loading States**

Mọi action đều có loading indicators:
- ✅ Save button shows spinner
- ✅ Disable buttons during mutations
- ✅ Optimistic updates cho UX mượt

---

## 📊 Component Architecture

```
App.tsx
├── AddRoomDrawer.tsx          (Single add)
├── EditRoomDrawer.tsx         (Full edit)
├── BulkAddRoomsModal.tsx      (Multi add)
└── RoomTable.tsx              (List + Inline edit)
    └── useUpdateRoom()        (React Query mutation)
```

### State Management Flow

```typescript
// App.tsx - Parent state
const [addDrawerOpen, setAddDrawerOpen] = useState(false);
const [editDrawerOpen, setEditDrawerOpen] = useState(false);
const [bulkAddModalOpen, setBulkAddModalOpen] = useState(false);
const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

// Pass to children
<EditRoomDrawer 
  open={editDrawerOpen} 
  room={selectedRoom}
  onClose={() => {
    setEditDrawerOpen(false);
    setSelectedRoom(null);
  }}
/>
```

---

## 🔧 API Integration

### Update Mutation

```typescript
// hooks/useRooms.ts
export const useUpdateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Room> }) =>
      roomAPI.update(id, data),
    onMutate: async ({ id, data }) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: roomKeys.lists() });
      const previousRooms = queryClient.getQueryData<Room[]>(roomKeys.lists());
      
      if (previousRooms) {
        queryClient.setQueryData<Room[]>(roomKeys.lists(), (old) =>
          old?.map((room) =>
            (room._id || room.id) === id ? { ...room, ...data } : room
          )
        );
      }
      
      return { previousRooms };
    },
    onError: (error, { id }, context) => {
      // Rollback
      if (context?.previousRooms) {
        queryClient.setQueryData(roomKeys.lists(), context.previousRooms);
      }
    },
    onSuccess: () => {
      message.success('Cập nhật phòng thành công');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() });
    },
  });
};
```

### Bulk Create

```typescript
// BulkAddRoomsModal.tsx
const handleSubmit = async () => {
  const promises = rooms.map(room => 
    createRoomMutation.mutateAsync(room)
  );
  
  // Execute all creates in parallel
  await Promise.all(promises);
  
  message.success(`Đã thêm ${rooms.length} phòng thành công`);
};
```

---

## 🎯 Benefits

### Performance
- ✅ **Optimistic updates** - UI instant response
- ✅ **Parallel requests** - Bulk add nhanh hơn
- ✅ **Smart caching** - Không refetch unnecessarily

### User Experience
- ✅ **Multiple workflows** - 3 cách để add/edit
- ✅ **Quick actions** - Inline edit cho speed
- ✅ **Batch operations** - Bulk add tiết kiệm thời gian
- ✅ **Visual feedback** - Loading, success, error states

### Developer Experience
- ✅ **Reusable mutations** - useUpdateRoom() reused
- ✅ **Type safety** - Full TypeScript
- ✅ **Maintainable** - Clear component structure
- ✅ **Testable** - Isolated logic

---

## 📝 Usage Examples

### Example 1: Quick Price Update

```typescript
// User double-clicks on a row
// Changes price from 2.000.000 to 2.500.000
// Clicks "Lưu"
// → UI updates instantly
// → API call in background
// → Success toast shows
```

### Example 2: Comprehensive Edit

```typescript
// User clicks "Chỉnh sửa chi tiết"
// Updates:
//   - Giá thuê: 2.500.000
//   - Tiền cọc: 5.000.000
//   - Tình trạng: "Đã thuê"
//   - Enable tiền điện + nước
//   - Chỉ số điện: 100
// Clicks "Lưu thay đổi"
// → All fields updated
// → Toast confirmation
```

### Example 3: Bulk Add 10 Rooms

```typescript
// User clicks "Thêm nhiều phòng"
// Fills Phòng 101 info
// Clicks "Nhân bản" 9 times
// Adjusts names: 101, 102, 103... 110
// Clicks "Thêm 10 phòng"
// → All 10 rooms created
// → Progress indicator
// → Success message
```

---

## 🚀 Future Enhancements

### Planned Features:

1. **Bulk Edit**
   - Select multiple rooms
   - Edit common fields
   - Apply to all selected

2. **Import/Export**
   - Import từ Excel
   - Export to Excel/CSV
   - Template download

3. **Advanced Filters**
   - Filter by price range
   - Filter by status
   - Filter by floor
   - Save filter presets

4. **History & Audit**
   - Track all changes
   - Who changed what
   - Undo/redo changes

5. **Templates**
   - Save room templates
   - Quick create from template
   - Default values per floor

---

## 📖 Documentation

**Related Docs:**
- [REACT_QUERY_GUIDE.md](./REACT_QUERY_GUIDE.md) - React Query usage
- [README.md](./README.md) - General setup
- [../GETTING_STARTED.md](../GETTING_STARTED.md) - Quick start

**Components:**
- `AddRoomDrawer.tsx` - Single room add
- `EditRoomDrawer.tsx` - Full room edit
- `BulkAddRoomsModal.tsx` - Bulk room add
- `RoomTable.tsx` - List + inline edit

**Hooks:**
- `useRooms()` - Get all rooms
- `useCreateRoom()` - Create mutation
- `useUpdateRoom()` - Update mutation
- `useDeleteRoom()` - Delete mutation

---

**🎉 Advanced features complete! Hệ thống giờ có đầy đủ CRUD operations với multiple workflows!**

_Last updated: January 2, 2026_

