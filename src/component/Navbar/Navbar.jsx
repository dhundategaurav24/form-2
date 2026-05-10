import { Menu } from 'antd';
import { Header } from 'antd/es/layout/layout';
import React from 'react'

const items1 = ['Home', 'About', 'AddUser' ].map(key => ({
  key,
  label: ` ${key}`,
}));

const Navbar = () => {
  return (
    <div>
       <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items1}
          style={{ flex: 1, minWidth: 0 }}
        />
      </Header>
    </div>
  )
}

export default Navbar
