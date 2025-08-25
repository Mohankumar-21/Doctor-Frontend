import React from 'react';
import "../styles/RegisterStyle.css";
import loginImage from './../image/doc2.png'
import { Form, Input, message } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { showLoading, hideLoading } from '../redux/features/alertSlice';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onFinishHandler = async (values) => {
    try {
      // dispatch(showLoading());

      const res = await axios.post('/login', values);
      // window.location.reload();
      dispatch(hideLoading());
      if (res.data.success) {
         localStorage.setItem("token", res.data.token);
        message.success("Login successfully");
        navigate("/");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("Something went wrong");
    }
  };

  return (
    <>
      <div className="page-container">
        <h1 className='head'>Welcome to Doctor Appointment </h1>
        <div className="form-container">
          <Form layout="vertical" onFinish={onFinishHandler} className="card">
          <div className="login-image-container">
            <img src={loginImage} alt="Login" className="login-image" />
            </div>

            <h2>Login Form</h2>
            <Form.Item label="Email" name="email">
              <Input type="email" required />
            </Form.Item>
            <Form.Item label="Password" name="password">
              <Input type="password" required />
            </Form.Item>
            <Link to="/register" className="link">
              Not already a user? Register here...
            </Link>
            <button className="btn btn-primary login-button" type="submit">
              Login
            </button>
          </Form>
        </div>
      </div>
    </>
  );
};

export default Login;
