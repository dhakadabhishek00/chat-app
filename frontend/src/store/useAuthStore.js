import { create } from "zustand";

export const useAuthStore=create((set)=>({
      authUser:{name:"john",_id:123,age:25},
      isLoading:false,
      isLoggedIn:false,


      login:()=>{
         console.log("we just logged inn ") 
         set({isLoading:true,isLoggedIn:true});
      },
}));