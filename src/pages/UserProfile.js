import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';

import {Form, Col, Row ,Input} from 'antd';

const UserProfile = () => {
   
  const [user, setUser] = useState([]);
  const params = useParams();

  const getUserInfo = async () =>
  {
     try
     {
      const res = await axios.post("/api/v1/user/userInfo",
      {userId:params.id },
      {
       headers : 
       {
         Authorization : ` Bearer ${localStorage.getItem('token')}`
       }
      })
       
      if(res.data.success)
      {
        setUser(res.data.data);
      }
     }
     catch(error)
     {
       console.log(error);
     }
  }

  useEffect(()=>
   {
     getUserInfo();

     //eslint-disable-next-line
   }, []);

   console.log('user Object:', user);

 

  return (
        <Layout>
            <h2 className='p-3' style={{textAlign:'center',}}>User Profile</h2>
            { user && (
            <Form layout="vertical"   
            className='m-3'
            initialValues={ user }
            key={JSON.stringify(user)}
            >

            <h4 className=''> Personal Details :  </h4> 
              <Row gutter={25}>
  
                  <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Name" 
                    name="name" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder=' ' />
                    </Form.Item>
                    </Col>
                     
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Email " 
                    name="email" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder=' ' />
                    </Form.Item>
                    </Col>

                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Admin " 
                    name="isAdmin" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder=' ' />
                    </Form.Item>
                    </Col>

                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="User Id " 
                    name="_id" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your email... ' />
                    </Form.Item>
                    </Col>
  
        
              </Row>
 
             
             
            </Form>
        )}
           
        </Layout>
  )
}

export default UserProfile;
