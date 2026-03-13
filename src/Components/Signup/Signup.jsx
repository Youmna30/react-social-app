import axios from 'axios';
import React, { useContext, useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom'
import { authContext } from '../../Context/AuthContext';


function Signup() {
    const { handleSubmit, register, watch, getValues, formState: { errors, touchedFields, isValid } } = useForm({
        mode: "all"
    });
    const [isLoading, setLoading] = useState(false);
    const [isError, setError] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);
    const {setUserToken} = useContext(authContext);
    const navigate = useNavigate();
    async function signup(values) {
        setLoading(true);
        try {
            const data = await axios.post("https://route-posts.routemisr.com/users/signup", values);
            setError(false);
            setErrorMessage(null)
            setLoading(false);
            setUserToken(data.data.data.token);
            localStorage.setItem("token",data.data.data.token)
            navigate("/home/feed")

        } catch (e) {
            setError(true);
            setErrorMessage(e.response.data.errors)
            setLoading(false);

        }

    }

    return (
        <div className='bg-gray-100 py-12 min-h-screen flex justify-center items-center'>
            <form onSubmit={handleSubmit(signup)} className='bg-white w-full mx-auto max-w-lg p-8 rounded-2xl shadow space-y-5'>
                <div className='text-center space-y-2'>
                    <h2 className='text-3xl font-bold'>Create account</h2>
                    <p>
                        Already have an account? <Link className='text-blue-400' to='/login'>Sign in</Link>
                    </p>
                </div>
                <div className='flex items-center gap-3 *:grow'>
                    <button className="bg-white border rounded-xl border-[#e5e5e5] cursor-pointer flex items-center justify-center gap-1 px-4 py-2 hover:scale-105 transition-transform duration-200">
                        <i className="fa-brands fa-google text-red-500"></i>
                        Google
                    </button>
                    <button className="border rounded-xl border-[#e5e5e5] cursor-pointer flex items-center justify-center gap-1 px-4 py-2 bg-blue-500 text-white hover:scale-105 transition-transform duration-200">
                        <svg aria-label="Facebook logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="white" d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"></path></svg>
                        Facebook
                    </button>
                </div>
                <div className='text-sm text-gray-400 text-center relative after:w-1/3 after:h-px after:bg-linear-to-r after:from-transparent after:via-gray-400/40 after:to-transparent after:absolute after:right-0 after:top-1/2 after:-translate-y-1/2 before:w-1/3 before:h-px before:bg-linear-to-r before:from-transparent before:via-gray-400/40 before:to-transparent before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2'>
                    or continue with email
                </div>
                <div>
                    <label htmlFor="name" className='text-sm mb-1 inline-block'>Full Name</label>
                    <div className='relative'>
                        <input {...register("name", {
                            required: {
                                value: true,
                                message: "*Name is required"
                            },
                            minLength: {
                                value: 3,
                                message: "*Name must be at least 3 characters"
                            },
                            maxLength: {
                                value: 20,
                                message: "*Name cannot be more than 20 characters"
                            }
                        })} type="text" placeholder='Enter your full name' className='bg-gray-100 w-full rounded-xl py-3 px-4 pl-11 border border-gray-300 focus:border-blue-600 focus:outline-none' id='name' name='name' />
                        <i className="fa-solid fa-user absolute top-1/3 left-4 text-gray-400"></i>
                    </div>
                    {errors?.name && touchedFields?.name && (<p className='text-red-500'>{errors?.name?.message}</p>)}

                </div>
                <div>
                    <label htmlFor="email" className='text-sm mb-1 inline-block'>Email Address</label>
                    <div className='relative'>
                        <input {...register("email", {
                            required: {
                                value: true,
                                message: "*Email is required"
                            },
                            pattern: {
                                value: /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                                message: "*Email is invalid"
                            }
                        })} type="email" placeholder='name@example.com' className='bg-gray-100 w-full rounded-xl py-3 px-4 pl-11 border border-gray-300 focus:border-blue-600 focus:outline-none' id='email' name='email' />
                        <i className="fa-solid fa-envelope absolute top-1/3 left-4 text-gray-400"></i>

                    </div>
                    {errors?.email && touchedFields?.email && (<p className='text-red-500'>{errors?.email?.message}</p>)}
                </div>
                <div>
                    <label htmlFor="password" className='text-sm mb-1 inline-block'>Password</label>
                    <div className='relative'>
                        <input {...register("password", {
                            required: {
                                value: true,
                                message: "*Password is required"
                            },
                            pattern: {
                                value: /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,}$/,
                                message: "*Password should be at least eight characters, at least one upper case English letter, one lower case English letter, one number and one special character"
                            }
                        })} type="password" placeholder='Create a strong password' className='bg-gray-100 w-full rounded-xl py-3 px-4 pl-11 border border-gray-300 focus:border-blue-600 focus:outline-none' id='password' name='password' />
                        <i className="fa-solid fa-lock absolute top-1/3 left-4 text-gray-400"></i>

                    </div>
                    {errors?.password && touchedFields?.password && (<p className='text-red-500'>{errors?.password?.message}</p>)}

                </div>
                <div>
                    <label htmlFor="rePassword" className='text-sm mb-1 inline-block'>Confirm Password</label>
                    <div className='relative'>
                        <input {...register("rePassword", {
                            required: {
                                value: true,
                                message: "*Confirm password is required"
                            },
                            validate: function (value) {
                                if (value === watch("password")) {
                                    return true
                                }
                                return "Passwords do not match"

                            }
                        })} type="password" placeholder='Confirm your password' className='bg-gray-100 w-full rounded-xl py-3 px-4 pl-11 border border-gray-300 focus:border-blue-600 focus:outline-none' id='rePassword' name='rePassword' />
                        <i className="fa-solid fa-lock absolute top-1/3 left-4 text-gray-400"></i>

                    </div>
                    {errors?.confirmPassword && touchedFields?.confirmPassword && (<p className='text-red-500'>{errors?.confirmPassword?.message}</p>)}

                </div>
                <div className='flex gap-3 items-center *:grow'>
                    <div>
                        <label htmlFor="dateOfBirth" className='text-sm mb-1 inline-block'>Date Of Birth</label>
                        <div className='relative'>
                            <input {...register("dateOfBirth", {
                                required: {
                                    value: true,
                                    message: "*Date of birth is required"
                                },
                                valueAsDate: true,
                                validate: function (value) {
                                    const currentYear = new Date().getFullYear();
                                    const userYear = value.getFullYear()
                                    if (currentYear - userYear < 18) {
                                        return "Age must be > 18"
                                    }
                                    return true;
                                }
                            })} type="date" className='bg-gray-100 w-full rounded-xl py-3 px-4 pl-11 border border-gray-300 focus:border-blue-600 focus:outline-none' id='dateOfBirth' name='dateOfBirth' />
                            <i className="fa-solid fa-calendar absolute top-1/3 left-4 text-gray-400"></i>

                        </div>
                        {errors?.dateOfBirth && touchedFields?.dateOfBirth && (<p className='text-red-500'>{errors?.dateOfBirth?.message}</p>)}

                    </div>
                    <div>
                        <label htmlFor="gender" className='text-sm mb-1 inline-block'>Gender</label>
                        <div className='relative'>
                            <select {...register("gender", {
                                required: {
                                    value: true,
                                    message: "*Gender is required"
                                }
                            })} name="gender" id="gender" className='bg-gray-100 w-full rounded-xl py-3 px-4 pl-11 border border-gray-300 focus:border-blue-600 focus:outline-none'>
                                <option value="">Select your gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                            <i className="fa-solid fa-venus-mars absolute top-1/3 left-4 text-gray-400"></i>

                        </div>
                        {errors?.gender && touchedFields?.gender && (<p className='text-red-500'>{errors?.gender?.message}</p>)}

                    </div>
                </div>

                <button type='submit' disabled={!isValid} className='disabled:cursor-not-allowed disabled:from-gray-500 disabled:to-gray-400 w-full py-3 bg-linear-to-r from-blue-600 to-blue-400 border-none text-white font-bold rounded-xl cursor-pointer'>
                    {!isLoading ? ( <>Create Account <i className="fa-solid fa-arrow-right ml-1"></i> </>) : "Please wait..."}
                    
                </button>
                {isError && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700">{errorMessage}</div>}
            </form>
        </div>
    )
}

export default Signup