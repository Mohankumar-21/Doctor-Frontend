import React , {useEffect, useState} from 'react';
import axios from 'axios';
import Layout from '../components/Layout';
import { useParams } from 'react-router-dom';
import { DatePicker, TimePicker, message } from 'antd';
import moment from "moment";
import { useDispatch, useSelector } from 'react-redux';
import {hideLoading,showLoading} from './../redux/features/alertSlice';

const BookingPage = () => {
 
    const {user} = useSelector((state) => state.user);
    const dispatch = useDispatch();
    const params = useParams();
    const [doctors, setDoctors] = useState([]);
    const [date, setDate] = useState();
    const [time, setTime] = useState();
    // eslint-disable-next-line
    const [isAvailable, setisAvailable] = useState(false);

    const getUserData = async () =>
       {
         try{
              
          const res = await axios.post("/api/v1/doctor/getDoctorById",
          { doctorId : params.doctorId}, 
          {
            headers : {
              Authorization : "Bearer " + localStorage.getItem("token"),
            },
          },
        );
  
        if(res.data.success)
        {
          setDoctors(res.data.data);
        }
        
       } catch(error)
         {
          console.log(error);
         }
       };


       // ==== Booking Functions 

       const handlingBooking = async () =>
       {
           
        try
        {
            if (!date && !time) {
                return alert("Date and time required");
              }
             dispatch(showLoading());
             const res = await axios.post('/api/v1/user/book-appointment',
             {
                doctorId : params.doctorId,
                userId : user._id,
                doctorInfo : doctors,
                date : date,
                userInfo : user,
                time : time,
             },
             {
                headers :
                 {
                    Authorization : `Bearer ${localStorage.getItem('token')}`
                 },
             });

             dispatch(hideLoading());
             if(res.data.success)
             {
                message.success(res.data.message);
             }
        }
        catch(error)
        {
            dispatch(hideLoading());
            console.log(error);

        }
       };

       // Availbility Handle Function 

       const handleAvailability  = async () =>
       {
              try
              {
                const res = await axios.post('/api/v1/user/booking-availability',
                {
                   doctorId : params.doctorId,
                   date,
                   time 
                },
                {
                   headers :
                    {
                       Authorization : `Bearer ${localStorage.getItem('token')}`
                    },
                });

                dispatch(hideLoading());
                if(res.data.success)
                {
                   setisAvailable(true);
                   message.success(res.data.message);
                }
                else
                {
                
                  message.success(res.data.message);
                }
              }
              catch(error)
              {
                dispatch(hideLoading());
                console.log(error);
              }
       };
  

    useEffect(()=>
    {
       getUserData();
       // eslint-disable-next-line 
    }, []);
    

  return (
    <Layout>
        <h2 className='p-3'>Booking Page</h2>

          <div className='container m-2'>
            {
                doctors && doctors.timings && (
                    <div>
                    <h4>Dr. {doctors.firstname} {doctors.lastname}</h4>
                    <h4>Fees : {doctors.feesPerConsultation} </h4>
                    <h4>Timings : {doctors.timings[0]} - {doctors.timings[1]} </h4>
                     <div className='d-flex flex-column w-50'>

                         <DatePicker
                         className='m-2'
                          format="DD-MM-YYYY" 
                          onChange={(value)=> 
                            {
                             
                         setDate(moment(value).format("DD-MM-YYYY"));
                            }}
                          />

                         <TimePicker
                         className='m-2'
                          format="HH:mm" 
                          onChange={(value)=> 
                            {
                            setTime(moment(value).format("HH:mm"));
                            }
                          
                          }/>
                         <button className='btn btn-primary m-3' onClick={handleAvailability} >Check Availability</button>

                         
                        <button className='btn btn-dark m-3' onClick={handlingBooking}>Book Now</button>
                            
                          
                    </div>
                    </div>
                )
            }

          </div>

    </Layout>
      
    
  )
};

export default BookingPage;
