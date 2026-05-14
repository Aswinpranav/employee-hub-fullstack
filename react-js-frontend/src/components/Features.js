import React from 'react';
import { Button, Card, CardText, CardBody, CardTitle, CardImg } from 'reactstrap';
import { Link } from 'react-router-dom';

const Features = () => {
    return (
        <div className='d-flex flex-row flex-wrap justify-content-center gap-4 my-5'>
            <div>
                <Card className='text-center glass-card' style={{ width: '22rem', minHeight: '26rem', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(5px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <div className="d-flex justify-content-center align-items-center mt-4" style={{ height: '180px', fontSize: '6rem' }}>
                        🧑‍💻
                    </div>
                    <CardBody className="d-flex flex-column justify-content-between">
                        <div>
                            <CardTitle tag="h3" className="fw-bold mb-3 text-white">Add Employee</CardTitle>
                            <CardText className="text-light mb-4 fs-5">Add a new team member to your organization.</CardText>
                        </div>
                        <Button color='success' size="lg" className="w-100 fw-bold shadow-lg" style={{ borderRadius: '12px' }}>
                            <Link to='/add-employee' className="text-white text-decoration-none d-block">ADD NOW</Link>
                        </Button>
                    </CardBody>
                </Card>
            </div>
            <div>
                <Card className='text-center glass-card' style={{ width: '22rem', minHeight: '26rem', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(5px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <div className="d-flex justify-content-center align-items-center mt-4" style={{ height: '180px', fontSize: '6rem' }}>
                        👥
                    </div>
                    <CardBody className="d-flex flex-column justify-content-between">
                        <div>
                            <CardTitle tag="h3" className="fw-bold mb-3 text-white">All Employees</CardTitle>
                            <CardText className="text-light mb-4 fs-5">View and manage all existing employees.</CardText>
                        </div>
                        <Button color="primary" size="lg" className="w-100 fw-bold shadow-lg" style={{ borderRadius: '12px' }}>
                            <Link to='/all-employees' className="text-white text-decoration-none d-block">VIEW DIRECTORY</Link>
                        </Button>
                    </CardBody>
                </Card>
            </div>
            <div>
                <Card className='text-center glass-card' style={{ width: '22rem', minHeight: '26rem', background: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(5px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)' }}>
                    <div className="d-flex justify-content-center align-items-center mt-4" style={{ height: '180px', fontSize: '6rem' }}>
                        🗑️
                    </div>
                    <CardBody className="d-flex flex-column justify-content-between">
                        <div>
                            <CardTitle tag="h3" className="fw-bold mb-3 text-white">Delete Employee</CardTitle>
                            <CardText className="text-light mb-4 fs-5">Remove an employee from the system.</CardText>
                        </div>
                        <Button color="danger" size="lg" className="w-100 fw-bold shadow-lg" style={{ borderRadius: '12px' }}>
                            <Link to='/delete-employee' className="text-white text-decoration-none d-block">REMOVE</Link>
                        </Button>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default Features;