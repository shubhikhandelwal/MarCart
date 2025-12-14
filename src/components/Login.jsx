import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as authLogin } from "../store/authSlice";
import Button from "./Button";
import Input from "./input";
import authService from "../appwrite/auth";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import Container from "./container";

function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState("");

    const login = async (data) => {
        setError("");
        try {
            const session = await authService.login(data);
            if (session) {
                const userData = await authService.getCurrentUser();
                if (userData) dispatch(authLogin(userData));
                navigate("/");
            }
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f0e15] text-white flex items-center justify-center w-screen">
            <Container>
                <div className="mx-auto w-full max-w-lg bg-[#16141f] rounded-2xl p-10 border border-[#2c2c3d] shadow-xl">
                    <h2 className="text-center text-3xl font-bold font-serif mb-2 text-white">
                        Login to acess The Roadmaps!
                    </h2>
                    <p className="text-center text-base text-[#ff7b7b] mb-6 font-serif">
                        Don't have an account?&nbsp;
                        <Link
                            to="/signup"
                            className="text-[#ff7b7b] hover:underline font-medium"
                        >
                            Sign Up
                        </Link>
                    </p>

                    {error && (
                        <p className="text-red-500 text-center mb-4">{error}</p>
                    )}

                    <form onSubmit={handleSubmit(login)} className="space-y-6">
                        <Input
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            className="bg-[#26263b] text-black placeholder-gray-400"
                            {...register("email", {
                                required: true,
                                validate: {
                                    matchPattern: (value) =>
                                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Email address must be a valid address",
                                },
                            })}
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="Enter your password"
                            className="bg-[#26263b] text-black placeholder-gray-400"
                            {...register("password", {
                                required: true,
                            })}
                        />
                        <Button
                            type="submit"
                            className="w-full bg-[#ff7b7b] text-white font-bold rounded-xl hover:bg-[#ff5c5c] transition duration-200"
                        >
                            Log In
                        </Button>
                    </form>
                </div>
            </Container>
        </div>
    );
}

export default Login;
