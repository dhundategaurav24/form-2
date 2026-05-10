import React from 'react';
import { LaptopOutlined, NotificationOutlined, UserOutlined } from '@ant-design/icons';
import { Breadcrumb, Layout, Menu, theme } from 'antd';
import Navbar from './component/Navbar/Navbar';
import { Link, Route, Routes } from 'react-router-dom';
import AddUser from './component/MG/AddUser/Adduser';
import Viewuser from './component/MG/Viewuser/Viewuser';
const { Header, Content, Footer, Sider } = Layout;
const items1 = ['Home', 'About', 'AddUser', 'Viewuser'].map(key => ({
  key,
  label:( <Link to={`/${key}`}>{key}</Link> )
}));

const App = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const currentYear = new Date().getFullYear();
  return (
    <Layout>
     {/* Header */}<Navbar />
      <div style={{ padding: '0 48px' }}>
        <Breadcrumb
          style={{ margin: '16px 0' }}
          items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
        />
        <Layout
          style={{ padding: '24px 0', background: colorBgContainer, borderRadius: borderRadiusLG }}
        >
          <Sider style={{ background: colorBgContainer }} width={200}>
            <Menu
              mode="inline"
              defaultSelectedKeys={['1']}
              defaultOpenKeys={['sub1']}
              style={{ height: '100%' }}
              items={items1}
            />
          </Sider>

          <AddUser />

        
         {/* routing start */}
        <Routes >
          <Route path="/" element={<Navbar />} />
          <Route path="/Adduser" element={<AddUser />} />
          <Route path="/Viewuser" element={<Viewuser />} />

        </Routes>


         {/* routing end */}
        </Layout>
      </div>
      <Footer style={{ textAlign: 'center' }}>Ant Design ©{currentYear} Created by Ant UED</Footer>
    </Layout>
  );
};
export default App;