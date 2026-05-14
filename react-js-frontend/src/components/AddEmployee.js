import React, { useEffect, useState } from "react";
import { Form, FormGroup, Label, Input, Button } from "reactstrap";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import BASE_URL from "../service/restapi";

const AddEmployee = () => {
    
    const [employee, setEmployee] = useState({});

    const handleForm = (e) => {
        console.log(employee);
        sendDataToPostAPI(employee);
        e.preventDefault();
    };

    const sendDataToPostAPI = (data) => {
        axios.post(`${BASE_URL}/create`, data).then(
            (response) => {
                console.log(response);
                console.log("Success!");
                toast.success("Saved Successfully", {
                    position: "top-center"
                });
            },
            (error) => {
                console.log(error);
                toast.error("Something went wrong", {
                    position: "top-center"
                });
            }
        );
    };

    useEffect(() => {
        document.title = "Add Employee";
    }, []);

    return (
        <div className="d-flex justify-content-center align-items-center my-5">
            <div className="card glass-card p-5 shadow-lg" style={{ width: '100%', maxWidth: '600px', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                <h2 className="text-center text-white mb-4 fw-bold">🧑‍💻 Add New Employee</h2>
                <Form onSubmit={handleForm}>
                    <FormGroup className="mb-4">
                        <Label for="name" className="text-white fw-semibold">Employee Name</Label>
                        <Input
                            id="name"
                            name="name"
                            placeholder="Enter employee name here"
                            type="text"
                            required
                            className="form-control"
                            onChange={(e) => {
                                setEmployee({ ...employee, name: e.target.value })
                            }}
                        />
                    </FormGroup>
                    <FormGroup className="mb-4">
                        <Label for="experience" className="text-white fw-semibold">Experience (In Years)</Label>
                        <Input
                            id="experience"
                            name="experience"
                            placeholder="Enter experience here"
                            type="text"
                            required
                            className="form-control"
                            onChange={(e) => {
                                setEmployee({ ...employee, experience: e.target.value })
                            }}
                        />
                    </FormGroup>
                    <FormGroup className="mb-4">
                        <Label for="companyName" className="text-white fw-semibold">Company Name</Label>
                        <Input
                            id="companyName"
                            name="companyName"
                            placeholder="Enter company name here"
                            type="text"
                            required
                            className="form-control"
                            onChange={(e) => {
                                setEmployee({ ...employee, companyName: e.target.value })
                            }}
                        />
                    </FormGroup>
                    <FormGroup className="mb-4">
                        <Label for="skills" className="text-white fw-semibold">Skills (Comma Separated)</Label>
                        <Input
                            id="skills"
                            name="skills"
                            placeholder="e.g. Java, React, SQL"
                            type="textarea"
                            required
                            className="form-control"
                            style={{ minHeight: '100px' }}
                            onChange={(e) => {
                                setEmployee({ ...employee, skills: e.target.value })
                            }}
                        />
                    </FormGroup>
                    <div className="d-flex justify-content-center gap-3 mt-4">
                        <Button type="submit" color="success" size="lg" className="fw-bold px-5">Submit</Button>
                        <Button type="reset" onClick={() => { setEmployee({ name: "", experience: "", companyName: "", skills: "" }) }} color="warning" size="lg" className="fw-bold px-5">Reset</Button>
                        <ToastContainer />
                    </div>
                </Form>
            </div>
        </div>
    );
};

export default AddEmployee;