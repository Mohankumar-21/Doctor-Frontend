import Layout from './../../components/Layout';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import {Form, Col, Row ,Input, TimePicker, message} from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {showLoading, hideLoading} from './../../redux/features/alertSlice';
import moment from 'moment';

const Profile = () => {

   const {user} = useSelector((state) => state.user);
   const [doctor, setDoctor] = useState([]);
   const params = useParams();
   const dispatch = useDispatch();
   const navigate = useNavigate();

   const hanleFinish = async (values) =>
  {
     try{
         dispatch(showLoading());
         const res = await axios.post('/api/v1/doctor/updateProfile', 
         {...values, userId: user._id, 
          timings : [
            moment(values.timings[0]).format("HH:mm"),
            moment(values.timings[1]).format("HH:mm"),
          ]
        },
         {
           headers :{
            Authorization: ` Bearer ${localStorage.getItem('token')}`
           }
         }
         )

         dispatch(hideLoading());
         if(res.data.success)
         {
          message.success(res.data.message);
          navigate('/');
         }
         else{
            message.error(res.data.success);
         }
     }
     catch(error)
     {
       dispatch(hideLoading());
       console.log(error);
       message.error("Something Went Wrong");
     }
  }

   //get DOC deatils

   const getDoctorInfo = async () =>
   {
      try
      {
       const res = await axios.post("/api/v1/doctor/getDoctorinfo",
       {userId:params.id },
       {
        headers : 
        {
          Authorization : ` Bearer ${localStorage.getItem('token')}`
        }
       })
        
       if(res.data.success)
       {
         setDoctor(res.data.data);
       }
      }
      catch(error)
      {
        console.log(error);
      }
   }

   useEffect(()=>
    {
      getDoctorInfo();

      //eslint-disable-next-line
    }, []);
    console.log('Doctor Object:', doctor);
  return (
    <Layout>
        <h2 className='p-3' style={{textAlign:'center',}}>Manage Profile</h2>
        { doctor && (
            <Form layout="vertical" 
            onFinish={hanleFinish}  
            className='m-3'
            initialValues={
              doctor && doctor.timings && doctor.timings.length === 2
    ? {
        ...doctor,
        timings: [
          moment(doctor.timings[0], "HH:mm"),
          moment(doctor.timings[1], "HH:mm"),
        ],
      }
    : {}
              }
            key={JSON.stringify(doctor)}
            >

            <h4 className=''> Personal Details :  </h4> 
              <Row gutter={25}>
  
                  <Col xs={24} md={24} lg={7}>
                    <Form.Item label="First Name" 
                    name="firstname" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your first Name... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Last Name" 
                    name="lastname" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your last Name... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Phone No" 
                    name="phone" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your Ph no... ' />
                    </Form.Item>
                    </Col>
                     
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Email " 
                    name="email" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your email... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Website" 
                    name="website" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your website... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Address" 
                    name="address" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your address... ' />
                    </Form.Item>
                  
                  </Col>
              </Row>
              <h4 className=''> Professional Details :  </h4> 
              <Row gutter={25}>
                  <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Specialization " 
                    name="Specialization" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your specialization... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Experience" 
                    name="experience" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your experience... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Fees Per Consultation" 
                    name="feesPerConsultation" 
                    required 
                    rules={[{required:true}]}
                    >
                    <Input type='text' placeholder='Enter your fees... ' />
                    </Form.Item>
                    </Col>
  
                    <Col xs={24} md={24} lg={7}>
                    <Form.Item label="Timings " 
                    name="timings" 
                    required 
                    >
  
                   <TimePicker.RangePicker format="HH:mm" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={24} lg={7}>
                  
                  </Col>
                  <Col xs={24} md={24} lg={7}>
                  <div className='d-flex justify-content-end'>
                     <button className='btn btn-primary form-btn' type='submit'>Update</button>
                 </div>
                  </Col>
              </Row>
             
            </Form>
        )}
    </Layout>
  )
}

export default Profile;
