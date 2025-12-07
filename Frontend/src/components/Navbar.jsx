import React, { use } from "react";
import { Menu, School } from "lucide-react";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
// import { DropdownMenu, DropdownMenuItem,DropdownMenuPortal,DropdownMenuSubContent, DropdownMenuLabel ,DropdownMenuSeparator,  DropdownMenuSub,DropdownMenuContent, DropdownMenuSubTrigger, DropdownMenuTrigger} from './ui/dropdown-menu';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
// import Darkmode from "../../Darkmode";
import Darkmode from "../pages/Darkmode";
import { SheetClose } from "./ui/sheet";
import { SheetTitle } from "./ui/sheet";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "./ui/sheet";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Link } from "react-router-dom";
import { useLogoutUSERMutation } from "../features/api/authApi";
import { toast } from "sonner";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLoadUserQuery } from "../features/api/authApi";

const Navbar = () => {
  const { data: user, isLoading } = useLoadUserQuery();

  const [logoutUser, { data, isSuccess }] = useLogoutUSERMutation();
  const navigate = useNavigate();
  // const LogoutHandler = async () => {
  //   if (isSuccess){
  //     toast.success (data.message || "Logout successfully");
  //   }
  //   else {
  //     toast.error (data.message || "Logout failed. Please try again.");
  //   }
  //   await logoutUser ();
  // }
  const LogoutHandler = async () => {
    try {
      const res = await logoutUser().unwrap();
      toast.success(res?.message || "Logout successful");
      refetch();
      navigate("/login");
    } catch (error) {
      toast.error(error?.data?.message || "Logout failed. Please try again.");
    }
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data.message || "Logout successfully");
      navigate("/login");
    }
  }, [isSuccess]);

  return (
    <div className="h-16 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10">
      {/* // destop divise  */}
      <div className=" max-w-7xl mx-auto hidden md:flex justify-between items-center gap-10 h-full ">
        <div className="flex items-center gap-2 ">
          <School size={30} />
          <h1 className="hidden md:block font-extrabold text-2xl">
            E-Learning
          </h1>
        </div>
        {/* User icon and dark mode icon  */}
        <div className="flex items-centergap-8">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="p-0 rounded-full h-8 w-8 overflow-hidden"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoUrl} alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>{" "}
              <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    {" "}
                    <Link to="/my-learning">My learning </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to="/profile">Edit Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={LogoutHandler}>
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />
                   <Link to="/admin/dashboard">
                <DropdownMenuItem>Dashboard</DropdownMenuItem>
              </Link>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login">
                <Button variant="outline" className="">
                  Login
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="">
                  Signup
                </Button>
              </Link>
            </div>
          )}
          <Darkmode />
        </div>
      </div>
      {/* // mobile divices */}
      <div className="flex md:hidden item-center justify-between px-4 h-full ">
        <h1 className="font-extrabold text-2xl ">E-Learning</h1>
        <MobileNavbar />
      </div>
    </div>
  );
};
export default Navbar;

const MobileNavbar = () => {
  const roll = "instructor";
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          className="rounded-full bg-gray-200 hover:bg-gray-300"
          variant="outline"
        >
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col">
        <SheetHeader className="flex flex-row items-center justify-between mt-2">
          <SheetTitle>E-Learning</SheetTitle>
          <Darkmode />
        </SheetHeader>
        <Separator className="mr-2" />
        <nav className=" flex flex-col space-y-4">
          <span>
            <Link to="/My-learning"> My Learning </Link>
          </span>
          <span>
            <Link to="/profile"> Edit Profile </Link>
          </span>
          <p> Log out</p>
        </nav>
        {roll === "instructor" && (
          <SheetFooter>
            <SheetClose asChild>
               <Link to="/admin/dashboard">
              <Button variant="outline">Dashboard</Button>
              </Link>
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};
// import React, { use } from "react";
// import { Menu, School } from "lucide-react";
// import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
// import {
//   DropdownMenu,
//   DropdownMenuTrigger,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuGroup,
// } from "./ui/dropdown-menu";
// import { Button } from "./ui/button";
// import Darkmode from "../pages/Darkmode";
// import { SheetClose } from "./ui/sheet";
// import { SheetTitle } from "./ui/sheet";
// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetFooter,
//   SheetHeader,
//   SheetTrigger,
// } from "./ui/sheet";
// import { Label } from "./ui/label";
// import { Input } from "./ui/input";
// import { Separator } from "@radix-ui/react-dropdown-menu";
// import { Link } from "react-router-dom";
// import { useLogoutUSERMutation } from "../features/api/authApi";
// import { toast } from "sonner";
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { useLoadUserQuery } from "../features/api/authApi"; 

// const Navbar = () => {
//   const { data: user, isLoading, refetch } = useLoadUserQuery(); // Added refetch here

//   const [logoutUser, { data, isSuccess }] = useLogoutUSERMutation();
//   const navigate = useNavigate();

//   const LogoutHandler = async () => {
//     try {
//       const res = await logoutUser().unwrap();
//       toast.success(res?.message || "Logout successful");
//       // Removed refetch() here as it might cause a race condition,
//       // and the useEffect below handles the navigation after success.
//       // If you need immediate state update, ensure refetch is returned from useLoadUserQuery
//       // and call it here. I've added it above.
      
//       // Let the useEffect handle the navigation to avoid redundant calls/hooks.
//     } catch (error) {
//       // Assuming 'error' is a standard RTK-Query error object
//       const errorMessage = error?.data?.message || error?.error || "Logout failed. Please try again.";
//       toast.error(errorMessage);
//     }
//   };

//   useEffect(() => {
//     if (isSuccess) {
//       toast.success(data.message || "Logout successfully");
//       navigate("/login");
//     }
//   }, [isSuccess, data, navigate]);
  
//   return (
//     <div className="h-16 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10">
//       {/* // desktop devise */}
//       <div className=" max-w-7xl mx-auto hidden md:flex justify-between items-center gap-10 h-full ">
//         <div className="flex items-center gap-2 ">
//           <School size={30} />
//           <h1 className="hidden md:block font-extrabold text-2xl">
//             E-Learning
//           </h1>
//         </div>
//         {/* User icon and dark mode icon */}
//         <div className="flex items-center gap-8"> {/* Corrected: Removed space in 'items-centergap-8' */}
//           {user ? (
//             <DropdownMenu>
//               {/* VVVVVVVV FIX APPLIED HERE VVVVVVVV */}
//               <DropdownMenuTrigger asChild> 
//                 <Button
//                   variant="outline"
//                   className="p-0 rounded-full h-8 w-8 overflow-hidden"
//                 >
//                   <Avatar className="h-8 w-8">
//                     <AvatarImage
//                       src={user.photoUrl}
//                       alt="@shadcn"
//                     />
//                     <AvatarFallback>CN</AvatarFallback>
//                   </Avatar>
//                 </Button>
//               </DropdownMenuTrigger> {/* <-- This enables the click event! */}
//               {/* ^^^^^^^^ FIX APPLIED HERE ^^^^^^^^ */}

//               <DropdownMenuContent className="w-56" align="end"> {/* Changed align to 'end' for better placement */}
//                 <DropdownMenuLabel>My Account</DropdownMenuLabel>
//                 <DropdownMenuGroup>
//                   <DropdownMenuItem> <Link to="/my-learning">My learning</Link></DropdownMenuItem>
//                   <DropdownMenuItem><Link to="/profile">Edit Profile</Link></DropdownMenuItem>
//                   <DropdownMenuItem onClick={LogoutHandler}>Log out</DropdownMenuItem>
//                 </DropdownMenuGroup>

//                 <DropdownMenuSeparator />
//                  <Link to="/admin/dashboard">
//                 <DropdownMenuItem>Dashboard</DropdownMenuItem>
//                 </Link>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           ) : (
//             <div className="flex items-center gap-2">
//               <Link to="/login">
//                 <Button variant="outline" className="">
//                   Login
//                 </Button>
//               </Link>
//               <Link to="/signup"> {/* Changed the second link to signup, assuming that's the intention */}
//                 <Button variant="outline" className="">
//                   Signup
//                 </Button>
//               </Link>
//             </div>
//           )}
//           <Darkmode />
//         </div>
//       </div>
//       {/* // mobile divices */}
//       <div className="flex md:hidden item-center justify-between px-4 h-full ">
//         <h1 className="font-extrabold text-2xl ">E-Learning</h1>
//         <MobileNavbar LogoutHandler={LogoutHandler} /> {/* Passing handler to mobile component */}
//       </div>
//     </div>
//   );
// };
// export default Navbar;

// const MobileNavbar = ({ LogoutHandler }) => {
//   const roll = "instructor";
//   return (
//     <Sheet>
//       <SheetTrigger asChild>
//         <Button
//           size="icon"
//           className="rounded-full bg-gray-200 hover:bg-gray-300"
//           variant="outline"
//         >
//           <Menu />
//         </Button>
//       </SheetTrigger>
//       <SheetContent className="flex flex-col">
//         <SheetHeader className="flex flex-row items-center justify-between mt-2">
//           <SheetTitle>E-Learning</SheetTitle>
//           <Darkmode />
//         </SheetHeader>
//         <Separator className="mr-2" />
//         <nav className=" flex flex-col space-y-4">
//           <span><Link to="/My-learning"> My Learning </Link></span>
//           <span><Link to="/profile"> Edit Profile </Link></span>
//           <span className="cursor-pointer" onClick={LogoutHandler}> Log out</span> {/* Added onClick for logout */}
//         </nav>
//         {roll === "instructor" && (
//           <SheetFooter>
//             <SheetClose asChild>
//               <Link to="/admin/dashboard">
//               <Button variant="outline" >Dashboard</Button>
//               </Link>
//             </SheetClose>
//           </SheetFooter>
//         )}
//       </SheetContent>
//     </Sheet>
//   );
// };