import React, { useEffect, useState } from "react";
import { Table, Button, ButtonGroup } from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import BASE_URL from "../service/restapi";
import axios from "axios";

const Employees = () => {

    const [employees, setEmployees] = useState([]);
    const [pageNumber, setPageNumber] = useState(0);

    const getAllEmployeesFromRestApi = () => {
        axios.get(`${BASE_URL}/getAllDeveloper`, {
            params: {
                pageNumber: (pageNumber > 0) ? pageNumber : 0,
                pageSize: 8
            }
        }).then(
            (response) => {
                console.log(response);
                setEmployees(response.data);
            },
            (error) => {
                console.log(error);
                toast.error("Something went wrong!", {
                    position: "top-center"
                });
            }
        );
    };

    useEffect(() => {
        document.title = "Employee Details";
        getAllEmployeesFromRestApi();
        toast.success("Employees has been loaded", {
            position: "top-center"
        });
        // eslint-disable-next-line
    }, []);

    return (
        <div className="d-flex flex-column align-items-center my-5">
            <div className="card glass-card p-4 shadow-lg w-100" style={{ background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                <h2 className="text-center text-white mb-4 fw-bold">👥 Employee Directory</h2>
                <div className="table-responsive">
                    <Table hover className="text-white" style={{ background: 'transparent' }}>
                        <thead style={{ background: 'rgba(255,255,255,0.2)' }}>
                            <tr>
                                <th>ID</th>
                                <th>Full Name</th>
                                <th>Experience (In Yrs)</th>
                                <th>Company Name</th>
                                <th>Skills</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees && employees.map((employee) => (
                                <tr key={employee.id} style={{ background: 'rgba(255,255,255,0.05)' }}>
                                    <td>{employee.id}</td>
                                    <td>{employee.name}</td>
                                    <td>{employee.experience}</td>
                                    <td>{employee.companyName}</td>
                                    <td>{employee.skills}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>
                <div className="d-flex justify-content-center gap-3 mt-4">
                    <Button onClick={() => {
                        setPageNumber(pageNumber > 0 ? pageNumber - 1 : 0);
                        getAllEmployeesFromRestApi();
                    }} color="primary" className="fw-bold px-4 shadow">Previous</Button>
                    <Button onClick={() => {
                        setPageNumber(pageNumber + 1);
                        getAllEmployeesFromRestApi();
                    }} color="primary" className="fw-bold px-4 shadow">Next</Button>
                    <ToastContainer />
                </div>
            </div>
        </div>
    );
};

export default Employees;