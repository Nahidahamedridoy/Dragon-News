'use client'

import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const RegisterPage = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()

    const [isShowPassword , setIsShowPassword ] = useState(false);

    const handleRegisterFunc = async (data) => {
        console.log(data);
        const { email, name, photo, password } = data;
        console.log(name, photo);

        const { data: res, error } = await authClient.signUp.email({
            name: name, // required
            email: email, // required
            password: password, // required
            image: photo,
            callbackURL: "/",
        })

        console.log(res, error);
        if (error) {
            alert(error.message)
        }
        if (res) {
            alert("signup successful")
        }

    }
    // console.log(watch("email"));
    // console.log(watch("password"));

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className="p-4 rounded-xl bg-white">
                <h2 className='font-bold text-3xl text-center mb-6'>Register your account</h2>

                <form className='space-y-4 ' onSubmit={handleSubmit(handleRegisterFunc)}>

                    {/* Name */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Name</legend>
                        <input type="text"
                            className="input"
                            placeholder="Enter your Name"
                            {...register("name", { required: "name filed is required" })}
                        />
                        {errors.name &&
                            <p className='text-red-500'>{errors.name.message}</p>}
                    </fieldset>
                    {/* photo */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Photo URL</legend>
                        <input type="text"
                            className="input"
                            placeholder="Enter your Photo URL"
                            {...register("photo", { required: "photo URL filed is required" })}
                        />
                        {errors.photo &&
                            <p className='text-red-500'>{errors.photo.message}</p>}
                    </fieldset>
                    {/* email */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email</legend>
                        <input type="email"
                            className="input"
                            placeholder="Enter your email address"
                            {...register("email", { required: "email filed is required" })}
                        />
                        {errors.email &&
                            <p className='text-red-500'>{errors.password.message}</p>}
                    </fieldset>
                    {/* password */}
                    <fieldset className="fieldset relative">
                        <legend className="fieldset-legend">Password</legend>
                        <input type={isShowPassword ? "text" : "password"}
                            className="input"
                            placeholder="Enter your password"
                            {...register("password", { required: 'password filed is required' })}
                        />
                        <span className='absolute right-8 top-4 cursor-pointer text-xl' onClick={() => setIsShowPassword(!isShowPassword)}>
                            {isShowPassword ? <FaEye /> : <FaEyeSlash />}
                        </span>
                        {errors.password &&
                            <p className='text-red-500'>{errors.password.message}</p>}
                    </fieldset>

                    <button className="btn w-full bg-slate-800 text-white">Register</button>

                </form>

                <p className='mt-4'>
                    Don't Have An Account ? <Link href={'/login'} className='text-red-500'> Login </Link>
                </p>

            </div>
        </div>
    );
};

export default RegisterPage;
