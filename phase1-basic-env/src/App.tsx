import { useState, useEffect, useRef } from 'react';
import { Button, Table, Modal, Form, Input, Space, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';

// 1. 定义我们数据的类型
interface User {
  id: number;
  name: string;
  email: string;
}

function App() {
  // ================= 核心 Hooks 实战：useState =================
  // 保存表格数据
  const [users, setUsers] = useState<User[]>([]);
  // 保存表格加载状态
  const [loading, setLoading] = useState(false);
  // 控制弹窗的显示与隐藏
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ================= 核心 Hooks 实战：useRef =================
  // 获取输入框的真实 DOM 引用，用于自动聚焦
  const inputRef = useRef<any>(null);

  // ================= 核心 Hooks 实战：useEffect =================
  // 模拟组件挂载后，去后端拉取数据
  useEffect(() => {
    // 假设这是一个真实的网络请求
    const fetchUsers = async () => {
      setLoading(true);
      // 模拟网络延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      // 模拟后端返回的数据
      const mockData: User[] = [
        { id: 1, name: '张三', email: 'zhangsan@example.com' },
        { id: 2, name: '李四', email: 'lisi@example.com' },
      ];
      setUsers(mockData);
      setLoading(false);
    };

    fetchUsers();

    // 注意：useEffect 最后可以 return 一个函数用于清理工作（比如清除定时器、解绑事件）
    // 这里暂时不需要
  }, []); // 这里的空数组代表：这个 useEffect 只在最开始挂载时执行一次！

  // 当弹窗打开时，我们让名字输入框自动获得焦点
  useEffect(() => {
    if (isModalOpen) {
      // setTimeout 是为了确保 Modal 完全渲染出来后再获取焦点
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isModalOpen]); // 这里的依赖数组代表：只要 isModalOpen 发生改变，就执行这个 useEffect！

  // ================= 组件事件处理 =================
  // Ant Design Form 的实例，用于获取和校验表单数据
  const [form] = Form.useForm();

  // 提交新增用户
  const handleAddUser = async () => {
    try {
      // 触发表单校验，获取填入的值
      const values = await form.validateFields();

      const newUser: User = {
        id: Date.now(), // 简单模拟唯一ID
        name: values.name,
        email: values.email
      };

      // == 重点：如何更新 React 的状态 （不可变原则 Immutable） ==
      // 错误写法：users.push(newUser); setUsers(users); -> 这样 React 发现地址没变，不会重新渲染！
      // 正确写法：浅拷贝一份新的数组，再把新项加进去
      setUsers([...users, newUser]);

      message.success('用户添加成功！');
      setIsModalOpen(false); // 关闭弹窗
      form.resetFields(); // 清空表单
    } catch (error) {
      console.error('表单校验失败:', error);
    }
  };

  // Ant Design Table 的列定义
  const columns: ColumnsType<User> = [
    {
      title: '序号',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  // 删除对应用户
  const handleDelete = (id: number) => {
    // 技巧：使用 filter 过滤掉要删除的那一项，产生一个新数组
    setUsers(users.filter(user => user.id !== id));
    message.success('删除成功');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>用户管理系统</h2>
        {/* 点击按钮，改变 isModalOpen 的状态为 true，从而弹出 Modal */}
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          新增用户
        </Button>
      </div>

      {/* 使用 Ant Design 的表格组件 */}
      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        loading={loading}
      />

      {/* 新增用户的弹窗 */}
      <Modal
        title="新增用户"
        open={isModalOpen}
        onOk={handleAddUser}
        // 点取消时，关闭弹窗并清空表单
        onCancel={() => { setIsModalOpen(false); form.resetFields(); }}
        okText="确认添加"
        cancelText="取消"
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名！' }]}
          >
            {/* 我们把 inputRef 绑定给这个 Input 组件 */}
            <Input ref={inputRef} placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱！' },
              { type: 'email', message: '请输入合法的邮箱格式！' }
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default App;
