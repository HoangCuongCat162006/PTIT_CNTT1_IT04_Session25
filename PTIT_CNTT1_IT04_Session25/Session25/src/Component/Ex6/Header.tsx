import React from "react";
import { Menu } from "antd";
import { NavLink, useLocation } from "react-router-dom";

const Header: React.FC = () => {
  const location = useLocation();

  return (
    <Menu
      mode="horizontal"
      selectedKeys={[location.pathname]}
    >
      <Menu.Item key="/home">
        <NavLink to="/home">Home</NavLink>
      </Menu.Item>
      <Menu.Item key="/product">
        <NavLink to="/product">Product</NavLink>
      </Menu.Item>
      <Menu.Item key="/detail">
        <NavLink to="/detail">Detail</NavLink>
      </Menu.Item>
    </Menu>
  );
};

export default Header;
