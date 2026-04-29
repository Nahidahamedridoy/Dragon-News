'use client'

import Link from 'next/link';
import React from 'react';
import { useForm } from 'react-hook-form';

const RegisterPage = () => {
    const { register, handleSubmit, watch, formState: { errors } } = useForm()

    const handleRegisterFunc = (data) => {
        console.log(data);
        const { email, name, photo, password } = data;
        console.log(name, photo);
    }
    console.log(watch("email"));
    console.log(watch("password"));

    return (
        <div className='container mx-auto min-h-[80vh] flex justify-center items-center bg-slate-100'>
            <div className="p-4 rounded-xl bg-white">
                <h2 className='font-bold text-3xl text-center mb-6'>Register your account</h2>

                <form className='space-y-4 ' onSubmit={handleSubmit(handleRegisterFunc)}>
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Email address</legend>
                        <input type="email"
                            className="input"
                            placeholder="Enter your email address"
                            {...register("email", { required: "email filed is required" })}
                        />
                        {errors.email &&
                            <p className='text-red-500'>{errors.password.message}</p>}
                    </fieldset>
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
                    {/* password */}
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Password</legend>
                        <input type="password"
                            className="input"
                            placeholder="Enter your password"
                            {...register("password", { required: 'password filed is required' })}
                        />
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
