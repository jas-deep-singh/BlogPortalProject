import React from 'react';
import { Button, InputFields } from '../index'
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useSelector, useDispatch } from 'react-redux';
import { loginUser } from '../../redux/authSlice';

function Login() {

  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const { error, isLoading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const login = (data) => {
    if (data) {
      dispatch(loginUser(data)).then((result) => {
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
          Welcome Back
        </h2>
        {error && (
          <div className="p-3 rounded-lg bg-red-100 text-red-700 border border-red-400">
            {error}
          </div>
        )}
        <form className="space-y-4 sm:space-y-5" onSubmit={handleSubmit(login)}>
          <InputFields
            type="email"
            label="Email"
            {...register("email", {
              required: true,
              validate: { matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) || "Email address must be a valid address", }
            })}
          />
          <InputFields
            id = "password"
            type="password"
            label="Password"
            {...register("password", {
              required: true,
              validate: { matchPattern: (value) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(value) || "Password must be at least 8 characters long, include uppercase, lowercase, number, and special character" }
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
              "Login"
            )}
          </Button>
        </form>

        <p className="text-sm text-gray-500 mt-4 text-center">
          Don&apos;t have an account?&nbsp;
          <Link to="/signin">
            Sign Up
          </Link>
        </p>
      </div>
    </div >
  );
}

export default Login;
