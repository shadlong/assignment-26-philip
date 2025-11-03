import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, message, Popconfirm } from 'antd';

const StudentsPage = () => {
  const [students, setStudents] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const response = await fetch('/api/students');
    const data = await response.json();
    setStudents(data);
  };

  const handleAddStudent = async (values) => {
    const response = await fetch('/api/students', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });
    if (response.ok) {
      message.success('Student added successfully!');
      fetchStudents();
      setIsModalVisible(false);
      form.resetFields();
    }
  };

  const handleEditStudent = async (values) => {
    const response = await fetch(`/api/students/${editingStudent.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    });
    if (response.ok) {
      message.success('Student updated successfully!');
      fetchStudents();
      setIsModalVisible(false);
      setEditingStudent(null);
      form.resetFields();
    }
  };

  const handleDeleteStudent = async (id) => {
    const response = await fetch(`/api/students/${id}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      message.success('Student deleted successfully!');
      fetchStudents();
    }
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    form.setFieldsValue(student);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setEditingStudent(null);
    form.resetFields();
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Grade',
      dataIndex: 'grade',
      key: 'grade',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <div>
          <Button type="link" onClick={() => openEditModal(record)}>
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this student?"
            onConfirm={() => handleDeleteStudent(record.id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </div>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>Students</h1>
      <Button type="primary" onClick={() => setIsModalVisible(true)}>
        Add Student
      </Button>
      <Table dataSource={students} columns={columns} rowKey="id" style={{ marginTop: '20px' }} />

      <Modal
        title={editingStudent ? "Edit Student" : "Add New Student"}
        visible={isModalVisible}
        onCancel={closeModal}
        footer={null}
      >
        <Form form={form} onFinish={editingStudent ? handleEditStudent : handleAddStudent}>
          <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Please input the name!' }]}>
            <Input />
          </Form.Item>
          <Form.Item name="age" label="Age" rules={[{ required: true, message: 'Please input the age!' }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item name="grade" label="Grade" rules={[{ required: true, message: 'Please input the grade!' }]}>
            <Input />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">
              {editingStudent ? "Update" : "Submit"}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default StudentsPage;
