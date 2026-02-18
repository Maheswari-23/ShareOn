/* eslint-disable react/no-unescaped-entities */

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { useAuth } from "@/context/AuthProvider";
import { getToken } from "firebase/messaging";
import { messaging } from "@/firebase"; // make sure this path is correct

const Login = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // 🔔 Function to Get & Save FCM Token
  const saveFCMToken = async (userId) => {
    try {
      const permission = await Notification.requestPermission();

      if (permission === "granted") {
        const token = await getToken(messaging, {
          vapidKey:
            "BDo_KKbNN6EIZDVAoEQ6bIY7tRM1DVGO6mXn51oXbplFiy5wQk0YXPi-VlSj-atAS48w0BwgTsMvwVCbJBDmUAk",
        });

        console.log("FCM TOKEN:", token);

        if (token) {
          await axios.post("http://localhost:8080/api/save-token", {
            userId,
            token,
          });

          console.log("Token saved successfully");
        }
      } else {
        console.log("Notification permission denied");
      }
    } catch (error) {
      console.error("FCM Error:", error);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/api/login",
        {
          email,
          password,
        }
      );

      console.log("User logged in:", response.data);

      const userId = response.data.userId;
      const role = response.data.role;

      localStorage.setItem("userId", userId);
      localStorage.setItem("role", role);

      // 🔔 SAVE FCM TOKEN AFTER LOGIN
      await saveFCMToken(userId);

      login();

      let redirectPath;

      if (role === "admin") {
        redirectPath = "/admin/dashboard";
      } else if (role === "biogasplant") {
        redirectPath = "/biogasplant/dashboard";
      } else {
        redirectPath = localStorage.getItem("redirectPath") || "/";
      }

      localStorage.removeItem("redirectPath");

      navigate(redirectPath);
      window.location.reload();

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-orange-600">
      <Card className="w-[300px] sm:w-96 p-5 bg-white">
        <CardHeader>
          <h1 className="text-2xl font-semibold text-center text-orange-600">
            Login
          </h1>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="mb-5">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-orange-600"
              >
                Email
              </label>
              <Input
                type="email"
                id="email"
                placeholder="Enter your email"
                required
                className="border-orange-600 p-5 rounded-[5px]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-orange-600"
              >
                Password
              </label>
              <Input
                type="password"
                id="password"
                placeholder="Enter your password"
                required
                className="border-orange-600 p-5 rounded-[5px]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex justify-center">
              <Button
                type="submit"
                className="w-[100px] bg-orange-600 text-white rounded-full mt-3 hover:bg-orange-600"
              >
                Login
              </Button>
            </div>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center">
          <p className="text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-orange-600">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Login;
