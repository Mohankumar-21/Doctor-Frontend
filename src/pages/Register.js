import React from 'react';
import "../styles/RegisterStyle.css";
import { Form, Input, message} from 'antd';
import loginImage from './../image/doc2.png';
import {Link, useNavigate} from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { showLoading, hideLoading } from '../redux/features/alertSlice';

const Register = () => {
     
  const navigate = useNavigate();
  const dispatch = useDispatch();
    const onfinishHandler = async (values)=>
    {
       try 
       {
          dispatch(showLoading());
           const res = await axios.post('/api/v1/user/register', values);
          dispatch(hideLoading());
           if(res.data.success)
           {
            message.success('Register Successfully');
            navigate('/login');
           }
           else{
            message.error(res.data.message);
           }
       }
       catch (error) {
         dispatch(hideLoading());
         message.error('something went wrong');
        console.log(error);
       }
    }
  return (
    <>
    <div className="page-container">
       <h1 className='head'>Welcome to Doctor Appointment </h1>
        <div className="form-container"> 
             <Form layout='vertical' onFinish={onfinishHandler} className='card'>
             <div className="login-image-container">
            <img src={loginImage} alt="Login" className="login-image" />
            </div>
                  <h2>Register Form</h2>
                  <Form.Item label="Name" name="name">
                    <Input type="text" required />
                  </Form.Item>
                  <Form.Item label="Email" name="email">
                    <Input type="email" required />
                  </Form.Item>
                  <Form.Item label="Password" name="password">
                    <Input type="password" required />
                  </Form.Item>
                  <Link to="/login" className="link">Already user Login here...</Link>
                 <button className="btn btn-primary" type="submit" >Register</button>
             </Form>
        </div>
        </div>
    </>
  )
}

export default Register
