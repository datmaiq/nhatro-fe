import api from '../lib/api';
import type { Room } from '../types';

// Room API
export const roomAPI = {
  // Get all rooms
  getAll: async (): Promise<Room[]> => {
    const response = await api.get<{ success: boolean; data: Room[] }>('/rooms');
    return response.data.data;
  },

  // Get room by ID
  getById: async (id: string): Promise<Room> => {
    const response = await api.get<{ success: boolean; data: Room }>(`/rooms/${id}`);
    return response.data.data;
  },

  // Create new room
  create: async (room: Omit<Room, 'id'>): Promise<Room> => {
    const response = await api.post<{ success: boolean; data: Room }>('/rooms', room);
    return response.data.data;
  },

  // Update room
  update: async (id: string, room: Partial<Room>): Promise<Room> => {
    const response = await api.put<{ success: boolean; data: Room }>(`/rooms/${id}`, room);
    return response.data.data;
  },

  // Delete room
  delete: async (id: string): Promise<void> => {
    await api.delete(`/rooms/${id}`);
  },

  // Get rooms by status
  getByStatus: async (status: string): Promise<Room[]> => {
    const response = await api.get<{ success: boolean; data: Room[] }>(`/rooms/status/${status}`);
    return response.data.data;
  },

  // Get rooms by group/floor
  getByNhom: async (nhom: string): Promise<Room[]> => {
    const response = await api.get<{ success: boolean; data: Room[] }>(`/rooms/nhom/${nhom}`);
    return response.data.data;
  },
};


