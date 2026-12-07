import { UpdateUserInfo } from "@/types/auth";
import axios from "axios";

const BASE_URL = typeof window === "undefined"
        ? `${process.env.BACKEND_URL}/api/users`
        : "/api/backend/users";

export async function getUserDetail(){
  const response = await axios.get(`${BASE_URL}/account`);
     console.log("User response:", response.data);
  return response.data;
}

export async function getAllUsers(){
  const response = await axios.get(`${BASE_URL}/all`);
  return response.data;
}

export async function updateUser(userData:UpdateUserInfo){
  const formData = new FormData();
  if(userData.name){
    formData.append("name", userData.name);
  }

  if(userData.email){
    formData.append("email", userData.email);
  }

  if(userData.password){
    formData.append("password", userData.password);
  }

  if(userData.address){
    formData.append("address", userData.address);
  }

  if(userData.phoneNumber){
    formData.append("phoneNumber", userData.phoneNumber);
  }

  if(userData.imageFile){
    formData.append("imageFile", userData.imageFile);
  }
  
  const response = await axios.put(`${BASE_URL}/update`, formData);
  return response.data;
}

export async function deactivateUserAccount(){
  const response = await axios.delete(`${BASE_URL}/deactivate`);
  return response.data;
}

