import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { roomAPI } from '../services/api';
import type { Room } from '../types';

// Query keys
export const roomKeys = {
  all: ['rooms'] as const,
  lists: () => [...roomKeys.all, 'list'] as const,
  list: (filters?: string) => [...roomKeys.lists(), filters] as const,
  details: () => [...roomKeys.all, 'detail'] as const,
  detail: (id: string) => [...roomKeys.details(), id] as const,
  byStatus: (status: string) => [...roomKeys.all, 'status', status] as const,
  byNhom: (nhom: string) => [...roomKeys.all, 'nhom', nhom] as const,
};

// Get all rooms
export const useRooms = () => {
  return useQuery({
    queryKey: roomKeys.lists(),
    queryFn: roomAPI.getAll,
  });
};

// Get room by ID
export const useRoom = (id: string) => {
  return useQuery({
    queryKey: roomKeys.detail(id),
    queryFn: () => roomAPI.getById(id),
    enabled: !!id,
  });
};

// Get rooms by status
export const useRoomsByStatus = (status: string) => {
  return useQuery({
    queryKey: roomKeys.byStatus(status),
    queryFn: () => roomAPI.getByStatus(status),
    enabled: !!status,
  });
};

// Get rooms by nhom
export const useRoomsByNhom = (nhom: string) => {
  return useQuery({
    queryKey: roomKeys.byNhom(nhom),
    queryFn: () => roomAPI.getByNhom(nhom),
    enabled: !!nhom,
  });
};

// Create room mutation
export const useCreateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (room: Omit<Room, 'id' | '_id'>) => roomAPI.create(room),
    onMutate: async (newRoom) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: roomKeys.lists() });

      // Snapshot previous value
      const previousRooms = queryClient.getQueryData<Room[]>(roomKeys.lists());

      // Optimistically update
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
      console.error('Error creating room:', error);
    },
    onSuccess: () => {
      message.success('Thêm phòng thành công');
    },
    onSettled: () => {
      // Refetch after error or success
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() });
    },
  });
};

// Update room mutation
export const useUpdateRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Room> }) =>
      roomAPI.update(id, data),
    onMutate: async ({ id, data }) => {
      await queryClient.cancelQueries({ queryKey: roomKeys.lists() });
      await queryClient.cancelQueries({ queryKey: roomKeys.detail(id) });

      const previousRooms = queryClient.getQueryData<Room[]>(roomKeys.lists());
      const previousRoom = queryClient.getQueryData<Room>(roomKeys.detail(id));

      // Optimistically update list
      if (previousRooms) {
        queryClient.setQueryData<Room[]>(roomKeys.lists(), (old) =>
          old?.map((room) =>
            (room._id || room.id) === id ? { ...room, ...data } : room
          )
        );
      }

      // Optimistically update detail
      if (previousRoom) {
        queryClient.setQueryData<Room>(roomKeys.detail(id), {
          ...previousRoom,
          ...data,
        });
      }

      return { previousRooms, previousRoom };
    },
    onError: (error, { id }, context) => {
      if (context?.previousRooms) {
        queryClient.setQueryData(roomKeys.lists(), context.previousRooms);
      }
      if (context?.previousRoom) {
        queryClient.setQueryData(roomKeys.detail(id), context.previousRoom);
      }
      message.error('Lỗi khi cập nhật phòng');
      console.error('Error updating room:', error);
    },
    onSuccess: () => {
      message.success('Cập nhật phòng thành công');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() });
    },
  });
};

// Delete room mutation
export const useDeleteRoom = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => roomAPI.delete(id),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: roomKeys.lists() });

      const previousRooms = queryClient.getQueryData<Room[]>(roomKeys.lists());

      // Optimistically remove from list
      if (previousRooms) {
        queryClient.setQueryData<Room[]>(roomKeys.lists(), (old) =>
          old?.filter((room) => (room._id || room.id) !== id)
        );
      }

      return { previousRooms };
    },
    onError: (error, id, context) => {
      if (context?.previousRooms) {
        queryClient.setQueryData(roomKeys.lists(), context.previousRooms);
      }
      message.error('Lỗi khi xóa phòng');
      console.error('Error deleting room:', error);
    },
    onSuccess: () => {
      message.success('Xóa phòng thành công');
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: roomKeys.lists() });
    },
  });
};


