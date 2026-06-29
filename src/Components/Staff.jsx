import React from 'react';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Appoinment from './Appoinment';
import Table from 'react-bootstrap/Table';
import { Button,Container } from 'react-bootstrap';

export default function Staff() {
    const [data, setData] = useState([]);
    const [admin, setAdmin] = useState([]);
    const [loginData, setLoginData] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/api/appoinment')
            .then((res) => {
                setData(res.data);
            })
    }, [])



    const deleteAppoinment = async (id) => {
        await axios.delete(`http://localhost:3000/api/appoinment/${id}`);
        setData(data.filter((item) => item._id !== id));
    }
        return (
            <>
            <Container>
                <h3 className='text-center mt-2'>Appoinment Details</h3>
                <Table className='table'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Mobile</th>
                            <th>Email</th>
                            <th>City</th>
                            <th>Department</th>
                            <th>Doctor</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((data, index) =>
                        (
                            <tr key={index}>
                                <td>{data.name}</td>
                                <td>{data.mobile}</td>
                                <td>{data.email}</td>
                                <td>{data.city}</td>
                                <td>{data.department}</td>
                                <td>{data.doctor}</td>
                                <td><Button onClick={() => deleteAppoinment(data._id)}>Completed</Button></td>
                            </tr>
                        ))
                        }
                    </tbody>
                </Table>
                </Container>
            </>
        )
}

