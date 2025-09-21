import React from 'react';
import { Button, InputFields } from '../index';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { registerUser } from '../../redux/authSlice';

function Signin() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, watch } = useForm();
  const { isLoading, error } = useSelector((state) => state.auth);
  const password = watch("password");
  const signup = (data) => {
    if (data) {
      dispatch(registerUser(data)).then((result) => {
        if (result.payload) {
          navigate("/");
        }
      })
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md p-6 sm:p-8 bg-white rounded-2xl shadow-lg">
        <h2 className="text-2xl sm:text-3xl font-bold text-purple-600 mb-6 text-center">
          Create Account
        </h2>
        {error && (
          <div className="p-3 rounded-lg bg-red-100 text-red-700 border border-red-400">
            {error}
          </div> 
        )}
        <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit(signup)}>
          <InputFields
            type="text"
            label="Full Name"
            {...register("name", { required: true })}
          />
          <InputFields
            type="email"
            label="Email"
            {...register("email", {
              required: true,
              validate: { matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address", }
            })}
          />
          <InputFields
            type="password"
            label="Password"
            {...register("password", {
              required: true,
              validate: { matchPattern: (value) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value) || "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character" }
            })}
          />
          <InputFields
            type="password"
            label="Confirm Password"
            {...register("confirmpassword", {
              required: true,
              validate: (value) => value === password || "passwords do not match"
            })}
          />

          <Button
            type="submit"
            className="w-full py-3 text-white font-semibold"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-4 h-4"></span>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Already have an account?{' '}
          <Link to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signin;
