# 🚀 React Query Implementation Guide

## Overview

Dự án đã được refactor để sử dụng **TanStack Query (React Query)** thay vì `useEffect` và `useState` thủ công. React Query cung cấp:

- ✅ **Automatic Caching** - Cache dữ liệu tự động
- ✅ **Background Refetching** - Tự động refetch khi window focus
- ✅ **Optimistic Updates** - Update UI ngay lập tức trước khi API response
- ✅ **Loading & Error States** - Quản lý states dễ dàng
- ✅ **Request Deduplication** - Tránh gọi API trùng lặp
- ✅ **DevTools** - Debug queries/mutations dễ dàng

## 📦 Installation

```bash
pnpm add @tanstack/react-query @tanstack/react-query-devtools
```

## 🏗️ Architecture

### 1. Query Client Setup

**File:** `src/lib/queryClient.ts`

```typescript
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});
```

### 2. Provider Setup

**File:** `src/main.tsx`

```typescript
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from './lib/queryClient';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);
```

### 3. Custom Hooks

**File:** `src/hooks/useRooms.ts`

Chứa tất cả logic queries và mutations cho rooms:

#### Query Keys

```typescript
export const roomKeys = {
  all: ['rooms'] as const,
  lists: () => [...roomKeys.all, 'list'] as const,
  list: (filters?: string) => [...roomKeys.lists(), filters] as const,
  details: () => [...roomKeys.all, 'detail'] as const,
  detail: (id: string) => [...roomKeys.details(), id] as const,
  byStatus: (status: string) => [...roomKeys.all, 'status', status] as const,
  byNhom: (nhom: string) => [...roomKeys.all, 'nhom', nhom] as const,
};
```

#### Queries

**Get all rooms:**
```typescript
export const useRooms = () => {
  return useQuery({
    queryKey: roomKeys.lists(),
    queryFn: roomAPI.getAll,
  });
};
```

**Get single room:**
```typescript
export const useRoom = (id: string) => {
  return useQuery({
    queryKey: roomKeys.detail(id),
    queryFn: () => roomAPI.getById(id),
    enabled: !!id,
  });
};
```

**Filter queries:**
```typescript
export const useRoomsByStatus = (status: string) => {
  return useQuery({
    queryKey: roomKeys.byStatus(status),
    queryFn: () => roomAPI.getByStatus(status),
    enabled: !!status,
  });
};
```

#### Mutations

**Create room:**
```typescript
export const useCreateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (room: Omit<Room, 'id' | '_id'>) => roomAPI.create(room),
    onMutate: async (newRoom) => {
      // Optimistic update
      await queryClient.cancelQueries({ queryKey: roomKeys.lists() });
      const previousRooms = queryClient.getQueryData<Room[]>(roomKeys.lists());
      
      if (previousRooms) {
        queryClient.setQueryData<Room[]>(roomKeys.lists(), (old) => [
          { ...newRoom, _id: 'temp-id' } as Room,
          ...(old || []),
        ]);
      }
      
      return { previousRooms };
    },
    onError: (error, newRoom, context) => {
      // Rollback on error
      if (context?.previousRooms) {
        queryClient.setQueryData(roomKeys.lists(), context.previousRooms);
      }
      message.error('Lỗi khi thêm phòng');
    },
    onSuccess: () => {
      message.success('Thêm phòng thành công');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() });
    },
  });
};
```

## 📖 Usage Examples

### In Components

**App.tsx:**
```typescript
import { useRooms, useDeleteRoom } from './hooks/useRooms';

const App: React.FC = () => {
  // Get rooms with loading state
  const { data: rooms = [], isLoading, refetch, isFetching } = useRooms();
  
  // Delete mutation
  const deleteRoomMutation = useDeleteRoom();

  const handleDelete = (roomId: string) => {
    deleteRoomMutation.mutate(roomId);
  };

  return (
    <div>
      {isLoading ? <Spin /> : <RoomTable rooms={rooms} onDelete={handleDelete} />}
      <Button onClick={() => refetch()} loading={isFetching}>
        Refresh
      </Button>
    </div>
  );
};
```

**AddRoomDrawer.tsx:**
```typescript
import { useCreateRoom } from '../hooks/useRooms';

const AddRoomDrawer: React.FC = ({ open, onClose }) => {
  const createRoomMutation = useCreateRoom();

  const handleSubmit = async () => {
    const values = await form.validateFields();
    
    await createRoomMutation.mutateAsync(newRoom);
    onClose();
  };

  return (
    <Drawer>
      <Button 
        onClick={handleSubmit}
        loading={createRoomMutation.isPending}
      >
        Thêm phòng
      </Button>
    </Drawer>
  );
};
```

## 🎯 Key Features

### 1. Automatic Caching

Data được cache tự động. Khi bạn navigate đi và quay lại, data vẫn còn trong cache.

```typescript
const { data: rooms } = useRooms(); // Data từ cache nếu có
```

### 2. Optimistic Updates

UI update ngay lập tức trước khi API response, tạo trải nghiệm mượt mà:

```typescript
onMutate: async (newRoom) => {
  // Update UI immediately
  queryClient.setQueryData<Room[]>(roomKeys.lists(), (old) => [
    newRoom,
    ...(old || []),
  ]);
}
```

### 3. Error Handling & Rollback

Nếu API call fail, tự động rollback về state trước đó:

```typescript
onError: (error, newRoom, context) => {
  // Rollback to previous state
  if (context?.previousRooms) {
    queryClient.setQueryData(roomKeys.lists(), context.previousRooms);
  }
}
```

### 4. Loading States

Loading states được quản lý tự động:

```typescript
const { data, isLoading, isFetching, isError } = useRooms();

if (isLoading) return <Spin />;
if (isError) return <Error />;
return <RoomTable rooms={data} />;
```

### 5. Manual Refetch

Có thể refetch data bất cứ lúc nào:

```typescript
const { refetch } = useRooms();

<Button onClick={() => refetch()}>Làm mới</Button>
```

### 6. Cache Invalidation

Tự động invalidate cache sau mutation:

```typescript
onSettled: () => {
  queryClient.invalidateQueries({ queryKey: roomKeys.lists() });
}
```

## 🛠️ DevTools

React Query DevTools được enable trong development mode:

```typescript
<ReactQueryDevtools initialIsOpen={false} />
```

Mở DevTools bằng cách:
1. Click vào icon React Query ở góc dưới màn hình
2. Xem queries, mutations, cache state
3. Debug và monitor API calls

## 📊 Query States

| State | Description |
|-------|-------------|
| `isLoading` | Lần đầu fetch data (chưa có cache) |
| `isFetching` | Đang fetch data (background refetch) |
| `isError` | Query failed |
| `isSuccess` | Query succeeded |
| `data` | Dữ liệu trả về |
| `error` | Error object nếu có |

## 🔄 Mutation States

| State | Description |
|-------|-------------|
| `isPending` | Mutation đang thực hiện |
| `isError` | Mutation failed |
| `isSuccess` | Mutation succeeded |
| `mutate()` | Fire and forget |
| `mutateAsync()` | Returns promise |

## 🎨 Best Practices

### 1. Query Keys Organization

```typescript
// Hierarchical structure
roomKeys = {
  all: ['rooms'],
  lists: () => [...roomKeys.all, 'list'],
  list: (filters) => [...roomKeys.lists(), filters],
  details: () => [...roomKeys.all, 'detail'],
  detail: (id) => [...roomKeys.details(), id],
}
```

### 2. Separation of Concerns

- `services/api.ts` - API calls
- `hooks/useRooms.ts` - React Query logic
- `components/` - UI components

### 3. Error Handling

```typescript
onError: (error) => {
  message.error('Có lỗi xảy ra');
  console.error(error);
}
```

### 4. Optimistic Updates Pattern

```typescript
1. onMutate: Cancel queries + Save snapshot + Update optimistically
2. onError: Rollback using snapshot
3. onSuccess: Show success message
4. onSettled: Invalidate to refetch real data
```

## 🚀 Performance Benefits

### Before (useEffect + useState):

```typescript
const [rooms, setRooms] = useState([]);
const [loading, setLoading] = useState(false);

useEffect(() => {
  setLoading(true);
  fetchRooms()
    .then(setRooms)
    .finally(() => setLoading(false));
}, []);
```

**Issues:**
- ❌ No caching
- ❌ Refetch on every mount
- ❌ Manual loading state
- ❌ Manual error handling
- ❌ No optimistic updates

### After (React Query):

```typescript
const { data: rooms = [], isLoading } = useRooms();
```

**Benefits:**
- ✅ Automatic caching
- ✅ Smart refetching
- ✅ Built-in loading state
- ✅ Built-in error handling
- ✅ Optimistic updates
- ✅ Request deduplication
- ✅ Less code

## 📚 Advanced Usage

### Dependent Queries

```typescript
const { data: room } = useRoom(roomId);
const { data: tenant } = useTenant(room?.tenantId, {
  enabled: !!room?.tenantId,
});
```

### Infinite Queries

```typescript
const {
  data,
  fetchNextPage,
  hasNextPage,
} = useInfiniteQuery({
  queryKey: ['rooms', 'infinite'],
  queryFn: ({ pageParam = 0 }) => fetchRooms(pageParam),
  getNextPageParam: (lastPage) => lastPage.nextCursor,
});
```

### Prefetching

```typescript
queryClient.prefetchQuery({
  queryKey: roomKeys.detail(roomId),
  queryFn: () => roomAPI.getById(roomId),
});
```

## 🔗 Resources

- [TanStack Query Docs](https://tanstack.com/query/latest)
- [React Query Best Practices](https://tkdodo.eu/blog/practical-react-query)
- [Query Key Factory](https://tkdodo.eu/blog/effective-react-query-keys)

---

**🎉 React Query integration complete!**


