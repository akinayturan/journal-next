'use client';

import React, {useState} from 'react';
import {Alert, Button, Col, FormGroup, Input, Label, Row} from "reactstrap";
import SimpleReactValidator from 'simple-react-validator';
import api from "../api";
import Validator from "@/components/Validator";
import { getSiteConfig } from "@/config/site-config";

const ContactForm = () => {
    const site = getSiteConfig();
    const formText = site.contactPage.form;
    const [data, setData] = useState({name: ""});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);

    const validator = new SimpleReactValidator();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (success || error) {
            setSuccess(false);
            setError(null);
        }

        if (!validator.allValid()) {
            validator.showMessages();
            return;
        }

        setLoading(true);

        try {
            await api('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            validator.hideMessages();
            setSuccess(true);
            setData({name: "", email: "", title: "", message: ""});
        } catch (e) {
            setError(e.message);
            setSuccess(false);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mb-5">
            <hr/>
            <div className="col-lg-12">
                <div className="section-heading">
                    <div className="section__desc">
                        <div>
                            <Row>
                                <Col md="6">
                                    <FormGroup>
                                        <Label>{formText.fields.name}</Label>
                                        <Validator validator={validator} name={formText.validatorNames.name} value={data.name} type="required">
                                            <Input
                                                type="text"
                                                disabled={!!loading}
                                                value={data.name || ''}
                                                onChange={(e) => setData({...data, name: e.currentTarget.value})}
                                            />
                                        </Validator>
                                    </FormGroup>
                                </Col>
                                <Col md="6">
                                    <FormGroup>
                                        <Label>{formText.fields.email}</Label>
                                        <Validator validator={validator} name={formText.validatorNames.email} value={data.email} type="required|email">
                                            <Input
                                                type="text"
                                                disabled={!!loading}
                                                value={data.email || ''}
                                                onChange={(e) => setData({...data, email: e.currentTarget.value})}
                                            />
                                        </Validator>
                                    </FormGroup>
                                </Col>
                            </Row>
                            <FormGroup>
                                <Label>{formText.fields.subject}</Label>
                                <Validator validator={validator} name={formText.validatorNames.subject} value={data.title} type="required">
                                    <Input
                                        type="text"
                                        disabled={!!loading}
                                        value={data.title || ''}
                                        onChange={(e) => setData({...data, title: e.currentTarget.value})}
                                    />
                                </Validator>
                            </FormGroup>
                            <FormGroup>
                                <Label>{formText.fields.message}</Label>
                                <Validator validator={validator} name={formText.validatorNames.message} value={data.message} type="required">
                                    <Input
                                        type="textarea"
                                        disabled={!!loading}
                                        rows={5}
                                        value={data.message || ''}
                                        onChange={(e) => setData({...data, message: e.currentTarget.value})}
                                    />
                                </Validator>
                            </FormGroup>

                            <Button
                                className="mt-3 btn-block"
                                color="primary"
                                disabled={!!loading}
                                onClick={handleSubmit}
                            >
                                {formText.submitLabel}
                            </Button>

                            {(error && <Alert color="danger" className="mt-2">
                                <i className="fa fa-exclamation-circle" aria-hidden="true"/>{error}
                            </Alert>) || (success && <Alert color="success" className="mt-2">
                                <i className="fa fa-check" aria-hidden="true"/>{formText.successMessage}
                            </Alert>) || (loading && <Alert color="warning" className="mt-2">
                                <i className="fa fa-spinner fa-spin" aria-hidden="true"/> {formText.loadingMessage}
                            </Alert>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;
