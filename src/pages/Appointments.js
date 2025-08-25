import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import axios from 'axios';
import moment from 'moment';
import { Table } from 'antd';

const Appointments = () => {
 
    const [appointments, setAppointments] = useState();

    const getAppointments =  async() =>
    {
        try
        {
           const res = await axios.get('/api/v1/user/user-appointments',
           {
             headers :
             {
                Authorization : ` Bearer ${localStorage.getItem('token')}`
             }
           }
           );
          
           if(res.data.success)
           {
            setAppointments(res.data.data);
           }
        }
        catch(error)
        {
            console.log(error);
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            await getAppointments();
            console.log(appointments);
        };
    
        fetchData();
    
        // eslint-disable-next-line
    }, []);
    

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
            title :'Date & Time',
            dataIndex :'date',
            render :(text, record) =>
            (
             <span>
                {moment(record.date).format("DD-MM-YYYY")} &nbsp;
                {moment(record.time).format("HH:mm")}
             </span>
            ),
        },
        {
            title :'Status',
            dataIndex :'status',
        },
    ]

  return (
   <Layout>
     <h2>Appointments Lists</h2>
     <Table columns={columns}  dataSource={appointments}/>
   </Layout>
  )
}

export default Appointments
