import { userReview } from "./user-reviews";

export type Product ={
    id:string;
    name:string;
    description:string;
    price:number;
    imageUrl:string;
    category:string;
    rating:number;
    reviewCount:number;
    inStock:boolean;
    reviews:userReview[]
}