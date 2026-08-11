export type userReview = {
    id:string;
    userImageUrl:string
    productid : string;
    userName:string;
    comments:string;
    rating:number;
    reviewDate:Date;
    Title:string;

}

export type addReviewParams=Pick<userReview,'Title'|'comments'|'rating'>