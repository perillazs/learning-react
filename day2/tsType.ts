// 定义 User 类型与 API 返回值类型
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  createdAt: string;
}

// 定义api返回值 泛型
interface ApiResponse<T> {
  code: number;
  message: string;
  data: T;
}

// 模拟一个获取user的异步函数
async function fetchUserById(id: number): Promise<ApiResponse<User>> {
  const data: User = {
    id: 1,
    name: 'John',
    email: 'john@do.com',
    role: 'user',
    createdAt: '2026-10-22'
  }
  const code = 200
  const message = 'ok'
  return { code, message, data }
}



