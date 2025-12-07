// import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
// // createApi is create an API service
// //fetchBaseQuery → used to call your backend (like axios)
// import { userLoggedIn} from '../authSlice';   // adjust path if needed
// // import rootReducer from './rootRudcure';
// //userLoggedIn → a Redux slice action to store user data after login
// const USER_API = 'http://localhost:8080/api/v1/users';

// export const authApi = createApi({
//   reducerPath: 'authApi',   // this is just a name for the API in reducer store
//   baseQuery: fetchBaseQuery({
//     baseUrl: USER_API,      // base URL of API
//     credentials: "include", //Always send cookies JWT token cookie, session cookie, etc.
//   }),

//   endpoints: (builder) => ({  // builder is comming from RTK Query
    
//     // -------------------- REGISTER USER --------------------
//     registerUSER: builder.mutation({
//       // When sending data → mutation post put delete 
//       // When fetching data → query get 
//       query: (inputData) => ({
//         url: "/register",
//         method: "POST",
//         body: inputData,  //inputData = object you pass from frontend (name, email, password)
//         //  sending data to backend
//       }),
//     }),

//     // -------------------- LOGIN USER --------------------
//     loginUSER: builder.mutation({
//       query: (inputData) => ({
//         url: "/login",
//         method: "POST",
//         body: inputData,
//       }),
    

//      loadUser: builder.query({
//       query: () => ({
//         url: "/profile",
//         method: "GET",
//       }),

//       updateUser: builder.mutation({
//         query:(formData) =>({
//           url:"update/profile",
//           method:"PUT",
//           body:formData,
//           credentials:"include",
//         })
//       })

//      })

//       // Optional: We can dispatch Redux actions after login
//     //   dispatch -- Because RTK Query only manages API caching by default.
//    // If you want to update your own Redux slice (like authSlice, userSlice, etc.), you must use:
//    //  queryFulfilled = “I will give you the API result when ready.” 
//    // arg = the argument you passed when calling the API hook.
//    async onQueryStarted(arg, { queryFulfilled, dispatch }) {
//         try {
//           const result = await queryFulfilled;
//           dispatch(userLoggedIn({ user: result.data.user }));
//         } catch (err) {
//           console.log("Login error:", err);
//         }
//       },
//     }),
     
//   }),
// });
// // Export hooks 
// export const {
//   useRegisterUSERMutation,
//   useLoginUSERMutation,
//   useLoadUserQuery,
//   useUpdateUserMutation,
// } = authApi;
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
// import { userLoggedIn } from "../authSlice";

// const USER_API = "http://localhost:8080/api/v1/users";

// export const authApi = createApi({
//   reducerPath: "authApi",

//   baseQuery: fetchBaseQuery({
//     baseUrl: USER_API,
//     credentials: "include", // send cookies with every request
//   }),

//   endpoints: (builder) => ({
//     // ------------------- REGISTER USER -------------------
//     registerUSER: builder.mutation({
//       query: (inputData) => ({
//         url: "/register",
//         method: "POST",
//         body: inputData,
//       }),
//     }),
//     // loadUser
//     // ------------------- LOGIN USER -------------------
//     loginUSER: builder.mutation({
//       query: (inputData) => ({
//         url: "/login",
//         method: "POST",
//         body: inputData,
//       }),
    
    

//       async onQueryStarted(arg, { queryFulfilled, dispatch }) {
//         try {
//           const result = await queryFulfilled;

//           // Save user to Redux slice
//           dispatch(userLoggedIn({ user: result.data.user }));
//         } catch (error) {
//           console.log("Login Error: ", error);
//         }
//       },
//     }),
//        // ------------------- LOGOUT USER -------------------
//     logoutUSER: builder.mutation({
//       query: () => ({
//         url: "/logout",
//         method: "GET",
        
//       }),

//       async onQueryStarted(_ , {queryFulfilled , dispatch}){
//         try{
           
//            dispatch(userLoggedIn({user:null}));
//         } catch (error) {
//           console.log("Logout Error: ", error);                                           
//         }
//       }
//     }),


//     // ------------------- LOAD USER -------------------
//     loadUser: builder.query({
//       query: () => ({
//         url: "/profile",
//         method: "GET",
//       }),
      
//       async onQueryStarted(arg, { queryFulfilled, dispatch }) {
//         try {
//           const result = await queryFulfilled;

//           // Save user to Redux slice
//           dispatch(userLoggedIn({ user: result.data.user }));
//         } catch (error) {
//           console.log("Login Error: ", error);
//         }
//       },
//     }),

//     // ------------------- UPDATE USER -------------------
//     updateUser: builder.mutation({
//       query: (formData) => ({
//         url: "/profile/update",
//         method: "PUT",
//         body: formData,
        
//       }),
//     }),
//   }),
// });

// // ------------------- EXPORT HOOKS -------------------
// export const {
//   useRegisterUSERMutation,
//   useLoginUSERMutation,
//   useLoadUserQuery,
//   useUpdateUserMutation,
//   useLogoutUSERMutation,
// } = authApi;
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn } from "../authSlice";

const USER_API = "http://localhost:8080/api/v1/users";

export const authApi = createApi({
  reducerPath: "authApi",

  baseQuery: fetchBaseQuery({
    baseUrl: USER_API,
    credentials: "include", // important for sending cookies
  }),

  endpoints: (builder) => ({
    // ------------------- REGISTER -------------------
    registerUSER: builder.mutation({
      query: (inputData) => ({
        url: "/register",
        method: "POST",
        body: inputData,
      }),
    }),

    // ------------------- LOGIN -------------------
    loginUSER: builder.mutation({
      query: (inputData) => ({
        url: "/login",
        method: "POST",
        body: inputData,
      }),

      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          dispatch(userLoggedIn({ user: result.data.user }));
        } catch (error) {
          console.log("Login Error:", error);
        }
      },
    }),

    // ------------------- LOGOUT -------------------
    logoutUSER: builder.mutation({
      query: () => ({
        url: "/logout",
        method: "GET",
      }),

      async onQueryStarted(_, { dispatch }) {
        dispatch(userLoggedIn({ user: null }));
      },
    }),

    // ------------------- LOAD USER (Profile) -------------------
    loadUser: builder.query({
      query: () => ({
        url: "/profile",
        method: "GET",
      }),

      async onQueryStarted(arg, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          dispatch(userLoggedIn({ user: result.data.user }));
        } catch (error) {
          console.log("Profile Error:", error);
        }
      },
    }),

    // ------------------- UPDATE PROFILE -------------------
    updateUser: builder.mutation({
      query: (formData) => ({
        url: "/profile/update",
        method: "PUT",
        body: formData,
      }),
    }),
    getCourseLecture: builder.query({
      query:(courseId) =>({
        url:`/${courseId}/lecture`,
        method:"GET",
      })
    })


  }),

});

// EXPORT HOOKS
export const {
  useRegisterUSERMutation,
  useLoginUSERMutation,
  useLoadUserQuery,
  useUpdateUserMutation,
  useLogoutUSERMutation,
  useGetCourseLectureQuery
} = authApi;
