import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Space, Tooltip } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useAuth } from '../contexts/AuthContext';
import type { LoginCredentials } from '../types/auth';

const { Title, Text } = Typography;

export const LoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  const handleLogin = async (values: LoginCredentials) => {
    setIsLoading(true);
    try {
      await login(values);
      navigate(from, { replace: true });
    } catch (error) {
      // Error already handled in AuthContext
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <Space direction="vertical" size="large" className="w-full">
          <div className="text-center">
            <UserOutlined className="text-5xl text-blue-500 mb-4" />
            <Title level={2} className="m-0">Đăng nhập</Title>
            <Text type="secondary">Quản lý Nhà trọ</Text>
          </div>

          <Form
            name="login"
            onFinish={handleLogin}
            autoComplete="off"
            layout="vertical"
            requiredMark={false}
          >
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
                placeholder="your@email.com"
                size="large"
              />
            </Form.Item>

            <Form.Item
              label={
                <Space>
                  <span>Mật khẩu</span>
                  <Tooltip title="Mật khẩu phải có ít nhất 6 ký tự">
                    <InfoCircleOutlined className="text-gray-400" />
                  </Tooltip>
                </Space>
              }
              name="password"
              rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu!' },
                { min: 6, message: 'Mật khẩu phải có ít nhất 6 ký tự!' },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Nhập mật khẩu của bạn"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoading}
                className="w-full bg-blue-500 hover:bg-blue-600"
              >
                Đăng nhập
              </Button>
            </Form.Item>
          </Form>

          <div className="text-center">
            <Text type="secondary">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="text-blue-500 hover:text-blue-600 font-medium">
                Đăng ký ngay
              </Link>
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
};

