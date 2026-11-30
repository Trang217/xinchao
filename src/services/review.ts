import { CreateReviewInfo } from "@/types/review";
import axios from "axios";

const BASE_URL="/api/backend/reviews";

export async function createReview(reviewData: CreateReviewInfo) {
    const res = await axios.post(`${BASE_URL}`, reviewData);
    return res.data;
}

export async function getReviewsForMenu(menuId:number){
  const response = await axios.get(`${BASE_URL}/menu-item/${menuId}`);
  return response.data;
}

export async function getAverageRating(menuId:number){
  const response = await axios.get(`${BASE_URL}/menu-item/avg/${menuId}`);
  return response.data;
}

