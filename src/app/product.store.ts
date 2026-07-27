import { computed, inject } from "@angular/core";
import {Product} from "../app/models/products";
import {signalStore ,withState,withComputed,withMethods, patchState, signalMethod} from "@ngrx/signals";
import {produce} from 'immer';
import { ToasterService } from "./services/toaster-service";
import { CartItem } from "./models/cart";
import { MatDialog } from "@angular/material/dialog";
import { SignInDialogue } from "./components/sign-in-dialogue/sign-in-dialogue";
import { signInParams, signUpParams, User } from "./models/user";
import { Router } from "@angular/router";
import { SignUpDialogue } from "./components/sign-up-dialogue/sign-up-dialogue";

export type ProductStoreState = {
    products:Product[];
    category :string;
    wishListItems:Product[];
    cartItems:CartItem[];
    user:User | undefined;
}

export const productStore = signalStore(
    {
        providedIn:'root'
    },
    withState
    ({
        products:[{
    id: 'd001',
    name: 'Floral Wrap Midi Dress',
    description: 'A flattering wrap-style midi dress with a vibrant floral print, perfect for summer outings.',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8',
    category: 'tops',
    rating: 4.5,
    reviews: 128,
    inStock: true,
  },
  {
    id: 'd002',
    name: 'Little Black Dress',
    description: 'A timeless black cocktail dress with a fitted silhouette, ideal for evening events.',
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae',
    category: 'tops',
    rating: 4.8,
    reviews: 342,
    inStock: true,
  },
  {
    id: 'd003',
    name: 'Bohemian Maxi Dress',
    description: 'Flowy, lightweight maxi dress with a boho-inspired pattern, great for beach days.',
    price: 74.5,
    imageUrl: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217',
    category: 'tops',
    rating: 4.3,
    reviews: 87,
    inStock: false,
  },
  {
    id: 'd004',
    name: 'Satin Slip Dress',
    description: 'A minimalist satin slip dress with adjustable straps and a sleek finish.',
    price: 64.0,
    imageUrl: 'https://images.unsplash.com/photo-1595521624992-48a59aef95c3',
    category: 'dresses',
    rating: 4.1,
    reviews: 56,
    inStock: true,
  },
  {
    id: 'd005',
    name: 'Off-Shoulder Sundress',
    description: 'Casual off-shoulder cotton sundress with a cinched waist, perfect for warm weather.',
    price: 45.99,
    imageUrl: 'https://images.unsplash.com/photo-1591369822096-ffd140ec948f',
    category: 'dresses',
    rating: 4.6,
    reviews: 201,
    inStock: true,
  },
  {
    id: 'd006',
    name: 'Sequin Party Dress',
    description: 'Eye-catching sequin dress with a bodycon fit, designed to shine at parties.',
    price: 99.99,
    imageUrl: 'https://images.unsplash.com/photo-1519789529866-6274a2b1ecd8',
    category: 'dresses',
    rating: 4.4,
    reviews: 73,
    inStock: false,
  },
  {
    id: 'd007',
    name: 'Denim Shirt Dress',
    description: 'A casual denim shirt dress with button-front closure and a relaxed fit.',
    price: 52.0,
    imageUrl: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a',
    category: 'dresses',
    rating: 4.2,
    reviews: 94,
    inStock: true,
  },
  {
    id: 'd008',
    name: 'Pleated A-Line Dress',
    description: 'Elegant pleated A-line dress with a tailored bodice, suitable for office or formal wear.',
    price: 68.99,
    imageUrl: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956',
    category: 'dresses',
    rating: 4.7,
    reviews: 156,
    inStock: true,
        }],
        category:'all',
        wishListItems:[],
        cartItems:[],
        user:undefined
    }as ProductStoreState) ,

    withComputed(({products, category,wishListItems,cartItems})=>({
    filteredProducts : computed(()=>{
        if(category() === 'all'){
        return products();
        }
        return products().filter((product)=> product.category === category().toLowerCase())
        }),
    wishListCount :computed(()=>{
        return wishListItems().length
    }),
    cartItemCount : computed(()=>{
        return cartItems().reduce((acc,item)=>acc + item.quantity,0)
    }),
    })),

    withMethods((store,toaster=inject(ToasterService),modal =inject(MatDialog),router=inject(Router))=>({
        setCategory:signalMethod<string>((category:string)=>{
        patchState(store, {category});
        }),

        addToWishlist:(product:Product) =>{
            const updateWishlistItems = produce(store.wishListItems(),(draft)=>{
                if(!draft.find((p) =>p.id === product.id)){
                    draft.push(product)
                }
            });
            patchState(store,{wishListItems:updateWishlistItems})
            toaster.success('Product added to wishlist')
        },
        removeWishlist:(product:Product)=>{
            patchState(store,{
                wishListItems : store.wishListItems().filter((item)=>item.id !== product.id)})
                toaster.success('Product removed from wishlist')
        },
        clearWishList:()=>{
            patchState(store,{wishListItems:[]})
        },

        addToCart:(product:Product,quantity =1) =>{
            const existingInwishlist = store.wishListItems().filter(item=>item.id !== product.id)
            const existingItemIndex = store.cartItems().findIndex(i=>i.product.id === product.id);
            const updateItems = produce(store.cartItems(),(draft) =>{
                if(existingItemIndex !== -1){
                    draft[existingItemIndex].quantity += quantity;
                    return
                }
               draft.push({product,quantity})
            })
            patchState(store,{cartItems:updateItems,wishListItems:existingInwishlist})
            toaster.success(existingItemIndex !== -1 ? 'Product added Again':'Product Added To the cart')
        },
        setItemQuantity:(params :{productId:string , quantity:number}) =>{
            const index = store.cartItems().findIndex(item => item.product.id === params.productId)
            const updated = produce(store.cartItems(),(draft)=>{
                draft[index].quantity = params.quantity
            });
            patchState(store,{cartItems:updated})
        },
        addAllToCartFromWishlist:() =>{
            const updateCart = produce(store.cartItems(),(draft) =>{
                store.wishListItems().forEach(item=>{
                    if(!draft.find(c=>c.product.id === item.id)){
                        draft.push({product:item,quantity:1})
                    }

                })
            })
            patchState(store,{cartItems:updateCart,wishListItems:[]})
        },
       
        moveToWishlist:(product:Product)=>{
            const updateCart = store.cartItems().filter(item=>item.product.id !== product.id );
             const updateWishList = produce(store.wishListItems(),(draft)=>{
                 if(!draft.find((item)=>item.id === product.id)){
                    draft.push(product);
                 }
             });

             patchState(store,{cartItems:updateCart,wishListItems:updateWishList})
        },
        removeFromWishList:(product:Product) =>{
            const updateCart = store.cartItems().filter(item=>item.product.id !== product.id);
            patchState(store,{cartItems:updateCart})
        },
        proceedToCheckout:()=>{
            if(!store.user()){
modal.open(SignInDialogue,{
                    disableClose:true,
                    data:{
                        checkout:true
                    }
                })
                return
            }
           else{
            router.navigate(['/checkout'])
           }     
        },

        signIn:({email,password,checkout,dialogId}:signInParams) =>{
            patchState(store,{
                user:{
                    id:'1',
                    email,
                    name:'saba',  
                }
            })
           modal.getDialogById(dialogId)?.close
            if(checkout){
                router.navigate(['/checkout'])
            }
        },
        SignUp:({email,name,password,checkout,dialogId}:signUpParams) =>{
            patchState(store,{
                user:{
                    id:'1',
                    email,
                    name, 
                     
                }
            })
           modal.getDialogById(dialogId)?.close
            if(checkout){
                router.navigate(['/checkout'])
            }
        },
        signOut:()=>{
            patchState(store,{user:undefined})
        }
    }))

)