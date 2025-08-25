import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';


const UserAppointInfo = () => {
// eslint-disable-next-line
    const [user, setUser] = useState([]);
    const params = useParams();
  
    const getUserInfo = async () =>
    {
       try
       {
        const res = await axios.post("/api/v1/",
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
  
    // eslint-disable-next-line
     const columns = [
        {
            title :'ID',
            dataIndex :'_id'
        },
        {
            title :'Doctor Id',
            dataIndex :'doctorId',
          
        },
        // {
        //     title :'Phone',
        //     dataIndex :'doctorId',
        //     render :(text, record) =>
        //     (
        //      <span>
        //          {record.doctorId.phone}
        //      </span>
        //     ),
        // },
        {
            title :'Status',
            dataIndex :'status',
        },
    ]
 
   
  
    return (
          <Layout>
              <h2 className='p-3' style={{textAlign:'center',}}>User Information</h2>
             
          </Layout>
    )
}

export default UserAppointInfo;
