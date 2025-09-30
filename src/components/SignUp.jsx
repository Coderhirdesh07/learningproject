import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser as authLogin } from '../store/authSlice';
import { Button, Input, Logo } from './index';
import { useDispatch } from 'react-redux';
import authService from '../appwrite/auth';
import { useForm } from 'react-hook-form';

function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();
  const create = async (data) => {
    setError('');
    try {
      const userData = await authService.createAccount(data);
      if (userData) {
        const response = await authService.getCurrentUser();
        if (response) dispatch();
        navigate('/');
      }
    } catch (error) {
      setError(error.message);
    }
  };
  return <div>SignUp</div>;
}

export default SignUp;
