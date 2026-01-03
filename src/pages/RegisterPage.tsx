import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Space, Select, Tooltip } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, UserAddOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import type { RegisterData } from '../types/auth';

const { Title, Text } = Typography;
const { Option } = Select;

export const RegisterPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (values: RegisterData) => {
    setIsLoading(true);
    try {
      await register(values);
      navigate('/', { replace: true });
    } catch (error) {
      // Error already handled in AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <Space direction="vertical" size="large" className="w-full">
          <div className="text-center">
            <UserAddOutlined className="text-5xl text-green-500 mb-4" />
            <Title level={2} className="m-0">Đăng ký tài khoản</Title>
            <Text type="secondary">Quản lý Nhà trọ</Text>
          </div>

          <Form
            name="register"
            onFinish={handleRegister}
            autoComplete="off"
            layout="vertical"
            requiredMark={false}
            initialValues={{ role: 'staff' }}
          >
            <Form.Item
              label="Họ và tên"
              name="fullName"
              rules={[
                { required: true, message: 'Vui lòng nhập họ tên!' },
                { min: 3, message: 'Họ tên phải có ít nhất 3 ký tự!' },
              ]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Ví dụ: Nguyễn Văn A"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Vui lòng nhập email!' },
                { type: 'email', message: 'Email không hợp lệ!' },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="email@example.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label={
                <Space>
                  <span>Mật khẩu</span>
                  <Tooltip title="Tối thiểu 6 ký tự. Nên bao gồm chữ hoa, chữ thường và số để bảo mật tốt hơn.">
                    <InfoCircleOutlined className="text-gray-400" />
                  </Tooltip>
                </Space>
              }
              name="password"
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu!' },
                { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!' },
              ]}
              extra={
                <Text type="secondary" className="text-xs">
                  Mật khẩu tốt: Tối thiểu 6 ký tự, bao gồm chữ và số
                </Text>
              }
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Tối thiểu 6 ký tự"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Xác nhận mật khẩu"
              name="confirmPassword"
              dependencies={['password']}
              rules={[
                { required: true, message: 'Vui lòng xác nhận mật khẩu!' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('password') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('Mật khẩu không khớp!'));
                  },
                }),
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Xác nhận mật khẩu"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label="Vai trò"
              name="role"
              rules={[{ required: true, message: 'Vui lòng chọn vai trò!' }]}
            >
              <Select size="large" placeholder="Chọn vai trò">
                <Option value="staff">
                  <Space>
                    <UserOutlined />
                    <span>Nhân viên (Xem thông tin)</span>
                  </Space>
                </Option>
                <Option value="manager">
                  <Space>
                    <UserOutlined />
                    <span>Quản lý (Thêm, sửa phòng)</span>
                  </Space>
                </Option>
                <Option value="admin">
                  <Space>
                    <UserOutlined />
                    <span>Admin (Toàn quyền)</span>
                  </Space>
                </Option>
              </Select>
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoading}
                className="w-full bg-green-500 hover:bg-green-600"
              >
                Đăng ký
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center">
            <Text type="secondary">
              Đã có tài khoản?{' '}
              <Link to="/login" className="text-blue-500 hover:text-blue-600 font-medium">
                Đăng nhập ngay
              </Link>
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
};

