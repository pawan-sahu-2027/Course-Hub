
// import React, { useEffect, useState } from "react";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogClose,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import Course from "./Course";
// import {
//   useLoadUserQuery,
//   useUpdateUserMutation,
// } from "@/features/api/authApi";
// import { Loader2 } from "lucide-react";
// import { toast } from "react-hot-toast";

//     function Profile() {
//   // -------------------- HOOKS ALWAYS ON TOP --------------------
//   const { data, isLoading, refetch } = useLoadUserQuery();

//   const [
//     updateUser,
//     {
//       data: updateUserData,
//       isLoading: updateUserIsLoading,
//       isSuccess,
//       error,
//       isError,
//     },
//   ] = useUpdateUserMutation();

//   const [name, setName] = useState("");
//   const [profilePhoto, setProfilePhoto] = useState(null);


//   // -------------------- SUCCESS / ERROR EFFECT --------------------

//    useEffect(() => {
//     if (isSuccess) {
//       refetch();
//       toast.success(updateUserData?.message || "Profile updated successfully!");
//     }

//     if (isError) {
//       toast.error(error?.data?.message || "Error updating profile");
//     }
//   }, [isSuccess, isError]);
//   // -------------------- HANDLE LOADING / NO USER --------------------
//   if (isLoading) {
//     return <h1 className="text-center mt-20">Profile is loading...</h1>;
//   }

//   if (!data || !data.user) {
//     return <h1 className="text-center mt-20">No user found. Please login again.</h1>;
//   }

//   // -------------------- SAFE TO USE USER NOW --------------------
//   const { user } = data;

//   // -------------------- FILE HANDLER --------------------
//   const onChangeHandler = (e) => {
//     const file = e.target.files?.[0];
//     if (file) setProfilePhoto(file);
//   };

//   // -------------------- UPDATE PROFILE --------------------
//   const updateUserHandler = async () => {
//     const formData = new FormData();
//     formData.append("name", name);
//     if (profilePhoto){ formData.append("profilePhoto", profilePhoto);
//     }
//     await updateUser(formData);
//   };

//   // -------------------- SUCCESS / ERROR EFFECT --------------------
//   // useEffect(() => {
//   //   if (isSuccess) {
//   //     refetch();
//   //     toast.success(updateUserData?.message || "Profile updated successfully!");
//   //   }

//   //   if (isError) {
//   //     toast.error(error?.data?.message || "Error updating profile");
//   //   }
//   // }, [isSuccess, isError]);



//   return (
//     <div className="max-w-4xl mx-auto px-4 my-24">
//       <h1 className="font-bold text-2xl text-center md:text-left">Profile</h1>

//       {/* -------------------- PROFILE IMAGE -------------------- */}
//       <div className="flex flex-col md:flex-row items-center gap-8 my-5">
//         <Avatar className="h-24 w-24 md:h-32 md:w-32 mb-4">
//           <AvatarImage
//             src={user.photoUrl || "https://github.com/shadcn.png"}
//             alt={user.name}
//           />
//           <AvatarFallback>{user.name?.substring(0, 2).toUpperCase()}</AvatarFallback>
//         </Avatar>
//       </div>

//       {/* -------------------- USER INFO -------------------- */}
//       <div className="mb-2">
//         <h1 className="font-semibold text-gray-900 dark:text-gray-100">
//           Name: <span className="font-normal text-gray-700">{user.name}</span>
//         </h1>
//       </div>

//       <div className="mb-2">
//         <h1 className="font-semibold text-gray-900 dark:text-gray-100">
//           Email: <span className="font-normal text-gray-700">{user.email}</span>
//         </h1>
//       </div>

//       <div className="mb-2">
//         <h1 className="font-semibold text-gray-900 dark:text-gray-100">
//           Role:{" "}
//           <span className="font-normal text-gray-700">{user.role.toUpperCase()}</span>
//         </h1>
//       </div>

//       {/* -------------------- EDIT PROFILE DIALOG -------------------- */}
//       <Dialog>
//         <DialogTrigger asChild>
//           <Button variant="outline">Edit Profile</Button>
//         </DialogTrigger>

//         <DialogContent className="sm:max-w-[425px]">
//           <DialogHeader>
//             <DialogTitle>Edit Profile</DialogTitle>
//             <DialogDescription>Update your account details.</DialogDescription>
//           </DialogHeader>

//           <div className="grid gap-4">
//             <div className="grid gap-3">
//               <Label>Name</Label>
//               <Input value={name} onChange={(e) => setName(e.target.value)} />
//             </div>

//             <div className="grid gap-3">
//               <Label>Profile Photo</Label>
//               <Input type="file" accept="image/*" onChange={onChangeHandler} />
//             </div>
//           </div>

//           <DialogFooter>
//             <DialogClose asChild>
//               <Button variant="outline">Cancel</Button>
//             </DialogClose>

//             <Button
//               disabled={updateUserIsLoading}
//               onClick={updateUserHandler}
//               type="button"
//             >
//               {updateUserIsLoading ? (
//                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//               ) : (
//                 "Save Changes"
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* -------------------- ENROLLED COURSES -------------------- */}
//       <div className="mt-10">
//         <h1 className="font-medium text-lg">Courses you're enrolled in</h1>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-5">
//           {user.enrolledCourses.length === 0 ? (
//             <h1>You are not enrolled in any courses yet.</h1>
//           ) : (
//             user.enrolledCourses.map((course) => (
//               <Course course={course} key={course._id} />
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Profile;
import React, { useEffect, useState } from "react";
import { useLoadUserQuery, useUpdateUserMutation } from "@/features/api/authApi";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";
import Course from "./Course"; // adjust path if required

function Profile() {
  // load the user
  const { data, isLoading, refetch } = useLoadUserQuery();
  const user = data?.user;

  // update mutation
  const [updateUser, { data: updateUserData, isLoading: updateUserLoading, isSuccess, isError, error }] =
    useUpdateUserMutation();

  // local form state
  const [name, setName] = useState("");
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [preview, setPreview] = useState("");

  // when user loads, populate name (only once)
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPreview(user.photoUrl || "");
    }
  }, [user]);

  // watch for update success / error
  useEffect(() => {
    if (isSuccess) {
      toast.success(updateUserData?.message || "Profile updated successfully!");
      refetch(); // re-load user data after successful update
    }

    if (isError) {
      toast.error(error?.data?.message || "Failed to update profile");
    }
  }, [isSuccess, isError, updateUserData, error, refetch]);

  // loading & missing user states
  if (isLoading) {
    return <h1 className="text-center mt-20">Profile is loading...</h1>;
  }

  if (!user) {
    return <h1 className="text-center mt-20">No user found. Please login again.</h1>;
  }

  // photo input handler
  const onChangeHandler = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // submit handler
  const updateUserHandler = async () => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      if (profilePhoto) formData.append("profilePhoto", profilePhoto);

      await updateUser(formData).unwrap();
      // success toast is handled in useEffect
    } catch (err) {
      toast.error(err?.data?.message || "Update failed");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 my-24">
      <h1 className="font-bold text-2xl text-center md:text-left">Profile</h1>

      <div className="flex flex-col md:flex-row items-center gap-8 my-5">
        <Avatar className="h-24 w-24 md:h-32 md:w-32">
          <AvatarImage src={preview || "https://github.com/shadcn.png"} alt={user.name} />
          <AvatarFallback>{(user.name || "U").substring(0, 2).toUpperCase()}</AvatarFallback>
        </Avatar>

        <div className="w-full md:w-auto">
          <div className="mb-2">
            <h2 className="font-semibold text-gray-900 dark:text-gray-100">
              Name: <span className="font-normal text-gray-700">{user.name}</span>
            </h2>
          </div>
          <div className="mb-2">
            <h2 className="font-semibold text-gray-900 dark:text-gray-100">
              Email: <span className="font-normal text-gray-700">{user.email}</span>
            </h2>
          </div>
          <div className="mb-2">
            <h2 className="font-semibold text-gray-900 dark:text-gray-100">
              Role: <span className="font-normal text-gray-700">{(user.role || "").toUpperCase()}</span>
            </h2>
          </div>

          {/* Edit profile dialog */}
          <div className="mt-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Edit Profile</Button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                  <DialogDescription>Update your account details.</DialogDescription>
                </DialogHeader>

                <div className="grid gap-4">
                  <div className="grid gap-3">
                    <Label>Name</Label>
                    <Input value={name} onChange={(e) => setName(e.target.value)} />
                  </div>

                  <div className="grid gap-3">
                    <Label>Profile Photo</Label>
                    <Input type="file" accept="image/*" onChange={onChangeHandler} />
                    {preview && (
                      <img src={preview} alt="preview" className="mt-2 h-24 w-24 object-cover rounded-md" />
                    )}
                  </div>
                </div>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>

                  <Button disabled={updateUserLoading} onClick={updateUserHandler} type="button">
                    {updateUserLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Save Changes"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Enrolled courses */}
      <div className="mt-10">
        <h2 className="font-medium text-lg">Courses you're enrolled in</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-5">
          {Array.isArray(user.enrolledCourses) && user.enrolledCourses.length > 0 ? (
            user.enrolledCourses.map((course) => <Course course={course} key={course._id} />)
          ) : (
            <div className="col-span-full">You are not enrolled in any courses yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
