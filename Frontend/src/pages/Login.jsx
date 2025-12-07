import React, { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppWindowIcon, CodeIcon, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRegisterUSERMutation ,useLoginUSERMutation, useLoadUserQuery } from "@/features/api/authApi";
import { toast } from "sonner";


const Login = () => {
  // const { refetch } = useLoadUserQuery();

  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loginInput, setLoginInput] = useState({ email: "", password: "" });
  const [
    registerUser,
    { data: registerData, error: registerError, isLoading: registerIsLoading , isSuccess: registerIsSuccess},
  ] = useRegisterUSERMutation();
  const [
    loginUser,
    { data: loginData, error: loginError, isLoading: loginIsLoading , isSuccess: loginIsSuccess },
  ] = useLoginUSERMutation();
   const navigate = useNavigate();

  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput({ ...signupInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };
  const handleRegistration = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action  = type === "signup" ? registerUser : loginUser;
    await action(inputData);
  };
  //  useEffect (() =>{
  //   if (registerIsSuccess && registerData) {
  //        toast.success(registerData.message || "Registration successful!");
  //      }
  //      if(registerError){
  //         toast.error(registerError.data.message || "Registration failed. Please try again.");
  //      }
  //      if (loginIsSuccess && loginData) {
  //        toast.success(loginData.message ||  "Login successful!");
  //         navigate('/');
  //       }
  //      if (loginError){
  //       toast.error(loginError.data.message ||"Login failed .pleasetry again")
  //      }
  //  },
  //     [loginIsLoading,registerIsLoading,loginData , registerData, loginError ,registerError]
  // ); 


  useEffect(() => {
  if (registerIsSuccess && registerData) {
    toast.success(registerData.message || "Registration successful!");
  }

  if (registerError) {
    toast.error(registerError.data?.message || "Registration failed!");
  }
}, [registerIsSuccess, registerData, registerError]);
useEffect(() => {
  if (loginIsSuccess && loginData) {
    toast.success(loginData.message || "Login successful!");
    // refetch();
    navigate("/");
  }

  if (loginError) {
    toast.error(loginError.data?.message || "Invalid email or password!");
  }
}, [loginIsSuccess, loginData, loginError]);

  return (
    <div className="flex item-center w-full justify-center mt-20 ">
      {/* <Tabs defaultValue="Signup"> */}
        <Tabs defaultValue="Login">
          <TabsList>
            <TabsTrigger value="Signup">Signup</TabsTrigger>
            <TabsTrigger value="Login">Login</TabsTrigger>
          </TabsList>
          <TabsContent value="Signup">
            <Card>
              <CardHeader>
                <CardTitle>Signup</CardTitle>
                <CardDescription>
                  Create a new account and click signup where you're done .
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-name">Name</Label>
                  <Input
                    type="text"
                    name="name"
                    value={signupInput.name}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    placeholder="Eg. patel"
                    required={true}
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-username">Email</Label>
                  <Input
                    type="email"
                    name="email"
                    value={signupInput.email}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    placeholder="Eg. patel"
                    required={true}
                  />
                </div>

                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-username">Password</Label>
                  <Input
                    type="password"
                    name="password"
                    value={signupInput.password}
                    onChange={(e) => changeInputHandler(e, "signup")}
                    placeholder="Eg. xyz"
                    required={true}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button disabled={registerIsLoading} onClick={() => handleRegistration("signup")}>
                  { registerIsLoading ?(
                    <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Loading...
                    </>
                  ) : "SignUp"}
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="Login">
            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                  Login your password here a.After signup you'll be logged
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-current">Enter your Email</Label>
                  <Input
                    type="email"
                    name="email"
                    value={loginInput.email}
                    onChange={(e) => changeInputHandler(e, "login")}
                    placeholder="Eg .patel@gmail.com"
                    required="true"
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-new"> password</Label>
                  <Input
                    type="password"
                    name="password"
                    value={loginInput.password}
                    onChange={(e) => changeInputHandler(e, "login")}
                    placeholder="Eg. xyz"
                    required="true"
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button disabled={loginIsLoading} onClick={() => handleRegistration("login")}>
                  {
                    loginIsLoading ?(
                      <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading...
                      </>
                    ) : "Login"
                  }
                  
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      {/* </Tabs> */}
    </div>
  );
};
export default Login;
