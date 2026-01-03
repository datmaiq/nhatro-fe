# 🏠 Hệ thống Quản lý Nhà trọ - Frontend

Ứng dụng quản lý nhà trọ được xây dựng bằng React, TypeScript, Ant Design và TailwindCSS.

> **Note**: Đây là phần Frontend. Backend API server nằm ở thư mục `../backend`

## ✨ Tính năng

- ✅ Quản lý danh sách phòng trọ
- ✅ Thêm phòng mới với đầy đủ thông tin
- ✅ Quản lý dịch vụ (điện, nước, rác)
- ✅ Theo dõi trạng thái phòng (Đang trống, Đã thuê, Chờ kí thu tôi)
- ✅ Quản lý thông tin khách thuê
- ✅ Giao diện đẹp, hiện đại và responsive

## 🚀 Cài đặt

### Yêu cầu
- Node.js >= 18
- pnpm (khuyến nghị)

### Các bước cài đặt

1. Clone hoặc tải dự án về

2. Cài đặt dependencies:
```bash
pnpm install
```

3. Tạo file `.env`:
```bash
VITE_API_URL=http://localhost:5000/api
```

4. Chạy development server:
```bash
pnpm dev
```

5. Mở trình duyệt và truy cập: `http://localhost:5173`

## 📦 Công nghệ sử dụng

- **React 18** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Ant Design** - UI Component Library
- **TailwindCSS** - Utility-first CSS Framework
- **TanStack Query (React Query)** - Data Fetching & State Management
- **Axios** - HTTP Client
- **pnpm** - Package Manager

## 🏗️ Cấu trúc dự án

```
template-react/
├── src/
│   ├── components/
│   │   ├── AddRoomDrawer.tsx  # Form thêm phòng
│   │   └── RoomTable.tsx      # Bảng danh sách phòng
│   ├── hooks/
│   │   └── useRooms.ts        # React Query hooks
│   ├── lib/
│   │   └── queryClient.ts     # React Query config
│   ├── services/
│   │   └── api.ts             # API service layer
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── App.tsx                # Main component
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── .env                       # Environment variables
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── vite.config.ts
```

## 📝 Scripts

- `pnpm dev` - Chạy development server
- `pnpm build` - Build production
- `pnpm preview` - Preview production build
- `pnpm lint` - Chạy ESLint
- `pnpm format` - Format code với Prettier

## 🎨 Tính năng chính

### 1. Thêm phòng mới
- Nhập thông tin cơ bản: tên phòng, tầng/dãy, diện tích, giá thuê
- Cấu hình dịch vụ: điện, nước, rác
- Thiết lập chu kỳ thu tiền và ngày lập hóa đơn

### 2. Quản lý danh sách phòng
- Xem danh sách tất cả phòng
- Hiển thị đầy đủ thông tin: giá thuê, trạng thái, tài chính
- Thao tác nhanh: chỉnh sửa, xóa phòng

### 3. Giao diện thân thiện
- Thiết kế hiện đại, dễ sử dụng
- Responsive trên mọi thiết bị
- Tích hợp Ant Design components

## 🔧 Tùy chỉnh

### Thay đổi giá dịch vụ mặc định

Chỉnh sửa file `src/components/AddRoomDrawer.tsx`:

```typescript
dichVu: {
  tienDien: {
    enabled: tienDienEnabled,
    chiSo: tienDienEnabled ? values.tienDienChiSo : 0,
    gia: 1700, // Đổi giá điện tại đây
  },
  tienNuoc: {
    enabled: tienNuocEnabled,
    chiSo: tienNuocEnabled ? values.tienNuocChiSo : 0,
    gia: 18000, // Đổi giá nước tại đây
  },
  tienRac: {
    enabled: tienRacEnabled,
    soLuong: tienRacEnabled ? values.tienRacSoLuong : 0,
    gia: 15000, // Đổi giá rác tại đây
  },
}
```

## 📱 Responsive Design

Ứng dụng được thiết kế responsive và hoạt động tốt trên:
- 💻 Desktop (>1024px)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (<768px)

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License

---

Made with ❤️ using React + TypeScript + Ant Design + TailwindCSS
