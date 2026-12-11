"use server"
import axios from "axios";
import { z }from "zod";
import { getToken } from "./auth";
import { headers } from "next/headers";

const passwordSchema = z.object({
    currentPassword:z.string()
        .min(1, "You must provide your current password"),
    newPassword:z.string()
        .min(8, "Password must be 8 characters")
        .regex(/[A-Z]/, "Must contain an uppercase letter")
        .regex(/[a-z]/, "Must contain a lowercase letter")
        .regex(/[0-9]/, "Must contain a number")
        .regex(/[^A-Za-z0-9\s]/, "Must contain a special character"),
    confirmNewPassword:z.string()
        .min(8, "You must confirm your new Password")
})
.refine((data)=> data.newPassword === data.confirmNewPassword,{
    message:"Passwords do not match!",
    path:["confirmNewPassword"]
})
.refine((data)=> data.currentPassword !== data.newPassword,{
    message:"New password must be different from current password!",
    path:["newPassword"]
});


const accountInfoSchema = z.object({
    name:z.string().min(1,"You must provide name"),
    email:z.email("Invalid email address"),
    address: z.string(),
    phoneNumber: z.string(),
});


type ActionState = {
    error:string,
    fieldErrors?:Record<string,string[]>,
    message?:string,
    success?:boolean
}

export async function changePasswordAction(prevState:ActionState,
                                           formData:FormData):Promise<ActionState>{
    const token = await getToken();
    if(!token){
        return {error: "You must login first!", success:false}
    }
    const changePasswordData = {
        currentPassword:formData.get("currentPassword"),
        newPassword:formData.get("newPassword"),
        confirmNewPassword:formData.get("confirmNewPassword")
    };

    const result = passwordSchema.safeParse(changePasswordData);
    if (!result.success) {
        return {
          error: "",
          fieldErrors: z.flattenError(result.error).fieldErrors,
        };
    };

    const { confirmNewPassword, ...passwordData } = result.data;

    try {
        const response = await axios.patch( "http://localhost:8090/api/users/change-password",
            passwordData,
            {
                headers:{ "Content-Type": "Application/json",
                Authorization:`Bearer ${token}`}
                
            }
        );
        console.log("change password successfully", response.data);
        return {error: "",fieldErrors: {}, message:response.data.message, success: true};
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return {
                error: error.response?.data?.message || "Change password failed!",
                success:false
            };
        };
        return { error: "Something went wrong!",
            success:false
         };
    }
}

export async function updateAccountAction(prevState:ActionState,
                                           formData:FormData):Promise<ActionState>{
    const token = await getToken();
    if(!token){
        return {error: "You must login first!", success:false}
    }
    const updateAccountData = {
        name:formData.get("name"),
        email:formData.get("email"),
        address:formData.get("address"),
        phoneNumber:formData.get("phoneNumber")

    };

    const result = accountInfoSchema.safeParse(updateAccountData);
    if (!result.success) {
        return {
          error: "",
          fieldErrors: z.flattenError(result.error).fieldErrors,
        };
    };

    try {
        const response = await axios.patch("http://localhost:8090/api/users/update-account",
            result.data,
            {
                headers:{ "Content-Type": "Application/json",
                Authorization:`Bearer ${token}`}
            }
        );
        console.log("update account successfully", response.data);
        return {
            error:"",
            fieldErrors:{},
            message:response?.data?.message,
            success:true
        }
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return {
                error: error.response?.data?.message || "Update account data failed!",
                success:false
            };
        };
        return { error: "Something went wrong!", success:false };
    }

}

export async function updateProfileImage(prevState:ActionState, formData:FormData):Promise<ActionState>{
    const token = await getToken();
    if(!token){
        return {error:"You must login", success:false}
    }

    const imageFile = formData.get("imageFile");
    if(!(imageFile instanceof File) || imageFile.size === 0){
        return {error:"Image is required", success:false}
    }

    if (imageFile.size > 5 * 1024 * 1024) {
        return {
            error: "Maximum image size is 5 MB",
            success: false
        };
    }

    try {
        const response = await axios.patch("http://localhost:8090/api/users/profile-image",
            formData,
            { headers:{
                 Authorization:`Bearer ${token}`
            }}
        );

        return {
            error:"",
            success:true,
            message:response?.data?.message
        }
        
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return {
                error: error.response?.data?.message || "Update account data failed!",
                success:false
            };
        };
        return { error: "Something went wrong!", success:false };
    }
}