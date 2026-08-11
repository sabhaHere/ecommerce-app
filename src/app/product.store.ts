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
import { Order } from "./models/order";
import {withStorageSync} from '@angular-architects/ngrx-toolkit'
import { addReviewParams, userReview } from "./models/user-reviews";

export type ProductStoreState = {
    products:Product[];
    category :string;
    wishListItems:Product[];
    cartItems:CartItem[];
    user:User | undefined;
    loading:boolean;
    selectedProductId:string | undefined
    writeReview:boolean
}

export const productStore = signalStore(
    {
        providedIn:'root'
    },
    withState
    ({
        products:[{
    id: 'd001',
    name: 'Classic Gold Chain Bracelet',
    description: 'A timeless gold-tone chain bracelet with a secure lobster clasp, perfect for everyday wear.',
    price: 12.99,
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a',
    category: 'bracelet',
    rating: 4.5,
    reviewCount: 128,
    inStock: true,
    reviews:[
        {
            id: 'r001',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'Alice Johnson',
            comments: 'Still shining bright after two seasons, no tarnish at all!',
            rating: 5,
            reviewDate: new Date('2023-10-01'),
            Title: 'Absolutely stunning!'
        },
        {
            id: 'r001b',
            userImageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2',
            userName: 'Priya Nair',
            comments: 'Great weight to it, doesn\'t feel cheap like other bracelets.',
            rating: 4,
            reviewDate: new Date('2023-11-05'),
            Title: 'Solid quality'
        },
        {
            id: 'r001c',
            userImageUrl: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe',
            userName: 'Marcus Chen',
            comments: 'Bought a few as gifts, all arrived intact.',
            rating: 5,
            reviewDate: new Date('2023-11-20'),
            Title: 'Great as gifts'
        }
    ]
  },
  {
    id: 'd002',
    name: 'Silver Cuban Link Chain',
    description: 'A bold silver-plated Cuban link chain with a protective anti-tarnish layer, ideal for layering.',
    price: 15.99,
    imageUrl: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e',
    category: 'chain',
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
    reviews:[
        {
            id: 'r002',
            productid: 'd002',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'Michael Smith',
            comments: 'Classic and elegant, catches the light beautifully.',
            rating: 5,
            reviewDate: new Date('2023-09-15'),
            Title: 'Perfect for any occasion'
        },
        {
            id: 'r002b',
            productid: 'd002',
            userImageUrl: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e',
            userName: 'Hannah Kim',
            comments: 'Wore it daily for months and it looked brand new.',
            rating: 5,
            reviewDate: new Date('2023-10-22'),
            Title: 'Anti-tarnish claim is real'
        },
        {
            id: 'r002c',
            productid: 'd002',
            userImageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
            userName: 'Daniel Rossi',
            comments: 'Sturdy links, slightly shorter than I expected but still lovely.',
            rating: 4,
            reviewDate: new Date('2023-11-02'),
            Title: 'Pretty but compact'
        }
    ]
  },
  {
    id: 'd003',
    name: 'Rose Gold Solitaire Ring',
    description: 'A delicate rose gold solitaire ring with anti-tarnish plating, great for everyday elegance.',
    price: 13.5,
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e',
    category: 'ring',
    rating: 4.3,
    reviewCount: 87,
    inStock: false,
    reviews:[
        {
            id: 'r003',
            productid: 'd003',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'Emily Davis',
            comments: 'Very charming, fits the finger perfectly.',
            rating: 4,
            reviewDate: new Date('2023-08-20'),
            Title: 'Great everyday ring'
        },
        {
            id: 'r003b',
            productid: 'd003',
            userImageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
            userName: 'Tom Becker',
            comments: 'Wish it was back in stock, my sister wants one too.',
            rating: 4,
            reviewDate: new Date('2023-09-30'),
            Title: 'Sold out too fast'
        }
    ]
  },
  {
    id: 'd004',
    name: 'Minimalist Rose Gold Bracelet',
    description: 'A minimalist rose gold bracelet with an adjustable chain and a sleek anti-tarnish finish.',
    price: 14.0,
    imageUrl: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0',
    category: 'bracelet',
    rating: 4.1,
    reviewCount: 56,
    inStock: true,
    reviews:[
        {
            id: 'r004',
            productid: 'd004',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'David Lee',
            comments: 'Elegant and simple, the rose gold tone is gorgeous.',
            rating: 4,
            reviewDate: new Date('2023-07-10'),
            Title: 'Sleek and stylish'
        },
        {
            id: 'r004b',
            productid: 'd004',
            userImageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
            userName: 'Grace Park',
            comments: 'Adjustable clasp is a nice practical touch.',
            rating: 4,
            reviewDate: new Date('2023-08-14'),
            Title: 'Lovely subtle detail'
        }
    ]
  },
  {
    id: 'd005',
    name: 'Brass Figaro Chain Necklace',
    description: 'A charming brass figaro chain with a long-lasting anti-tarnish coating, versatile for layering or wearing solo.',
    price: 18.99,
    imageUrl: 'https://images.unsplash.com/photo-1620656798579-1284ff4b28f1',
    category: 'chain',
    rating: 4.6,
    reviewCount: 201,
    inStock: true,
    reviews:[
        {
            id: 'r005',
            productid: 'd005',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'Sophia Martinez',
            comments: 'Light and delicate, perfect for daily wear!',
            rating: 5,
            reviewDate: new Date('2023-06-05'),
            Title: 'My go-to chain!'
        },
        {
            id: 'r005b',
            productid: 'd005',
            userImageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552',
            userName: 'Noah Fischer',
            comments: 'Gifted this to my grandmother, she loved the detail work.',
            rating: 5,
            reviewDate: new Date('2023-07-19'),
            Title: 'Great gift idea'
        },
        {
            id: 'r005c',
            productid: 'd005',
            userImageUrl: 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e',
            userName: 'Isabella Rossi',
            comments: 'A year later, still looks freshly polished.',
            rating: 4,
            reviewDate: new Date('2023-09-02'),
            Title: 'Held up really well'
        }
    ]
  },
  {
    id: 'd006',
    name: 'Sparkle Statement Ring',
    description: 'An eye-catching statement ring with a mirrored gem-set finish, designed to shine for years without tarnishing.',
    price: 21.99,
    imageUrl: 'https://images.unsplash.com/photo-1603561596112-0a132b757442',
    category: 'ring',
    rating: 4.4,
    reviewCount: 73,
    inStock: false,
    reviews:[
        {
            id: 'r006',
            productid: 'd006',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'Liam Brown',
            comments: 'Sparkly and fun, sizing runs a bit small.',
            rating: 4,
            reviewDate: new Date('2023-05-12'),
            Title: 'Great statement piece'
        },
        {
            id: 'r006b',
            productid: 'd006',
            userImageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
            userName: 'Ava Thompson',
            comments: 'Everyone asked where I got it, very eye-catching.',
            rating: 5,
            reviewDate: new Date('2023-06-28'),
            Title: 'Compliment magnet'
        }
    ]
  },
  {
    id: 'd007',
    name: 'Pewter Charm Bracelet',
    description: 'A rustic pewter charm bracelet with a matte anti-tarnish finish and sturdy clasp closure.',
    price: 16.0,
    imageUrl: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d',
    category: 'bracelet',
    rating: 4.2,
    reviewCount: 94,
    inStock: true,
    reviews:[
        {
            id: 'r007',
            productid: 'd007',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'Olivia Wilson',
            comments: 'Sturdy and detailed, love the matte look.',
            rating: 4,
            reviewDate: new Date('2023-04-18'),
            Title: 'Rustic and charming'
        },
        {
            id: 'r007b',
            productid: 'd007',
            userImageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e',
            userName: 'Ethan Walker',
            comments: 'Great heft, feels like a real collectible piece.',
            rating: 4,
            reviewDate: new Date('2023-05-30'),
            Title: 'Well made'
        }
    ]
  },
  {
    id: 'd008',
    name: 'Pearl Cluster Chain Necklace',
    description: 'An elegant pearl cluster chain necklace with a tailored metal frame and anti-tarnish plating, suitable for formal wear.',
    price: 19.99,
    imageUrl: 'https://images.unsplash.com/photo-1611652022416-a9419f7434c1',
    category: 'chain',
    rating: 4.7,
    reviewCount: 156,
    inStock: true,
    reviews:[
        {
            id: 'r008',
            productid: 'd008',
            userImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
            userName: 'James Taylor',
            comments: 'Beautiful and well-crafted, love this necklace!',
            rating: 5,
            reviewDate: new Date('2023-03-22'),
            Title: 'Elegant and flattering'
        },
        {
            id: 'r008b',
            productid: 'd008',
            userImageUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1',
            userName: 'Chloe Bennett',
            comments: 'Pairs beautifully with both casual and formal outfits.',
            rating: 5,
            reviewDate: new Date('2023-04-30'),
            Title: 'Fits every occasion'
        },
        {
            id: 'r008c',
            productid: 'd008',
            userImageUrl: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe',
            userName: 'Ryan Cooper',
            comments: 'A bit pricier than others but the quality justifies it.',
            rating: 4,
            reviewDate: new Date('2023-05-15'),
            Title: 'Worth the splurge'
        }
    ],
}],
    category:'all',
    wishListItems:[],
    cartItems:[],
    writeReview:false,
    user:undefined,
        loading:false,
        selectedProductId:undefined,
    }as ProductStoreState) ,

    withComputed(({products, category,wishListItems,cartItems,selectedProductId})=>({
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
    selectedProduct :computed(()=> products().find((p)=>p.id === selectedProductId() ))
    })),
    withStorageSync({key:'modern-store',select:({cartItems,wishListItems}) => ({cartItems,wishListItems})}),

    withMethods((store,toaster=inject(ToasterService),modal =inject(MatDialog),router=inject(Router))=>({
        setCategory:signalMethod<string>((category:string)=>{
        patchState(store, {category});
        }),
        
        setSelectedProductId:signalMethod<string>((productId:string)=>{
            patchState(store,{selectedProductId:productId})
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
        placeOrder:async() => {
            patchState(store,{loading:true})
            const user = store.user();
            if(!user){
                toaster.error('User not Logged In')
                patchState(store,{loading:false})
                return
            }
            const order:Order ={
                id:crypto.randomUUID(),
                userId:user.id,
                total:store.cartItems().reduce((acc,item)=>acc + item.quantity * item.product.price ,0),
                items:store.cartItems(),
                paymentStatus:'success'
            }

            await new Promise((resolve)=> setTimeout(resolve,1000));
            patchState(store,{loading:false,cartItems:[]})
            router.navigate(['/order-success'])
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
        },
        showWriteReview:()=>{
            patchState(store,{writeReview:true})
        },
        hideWriteReview:()=>{
            patchState(store,{writeReview:false})
        },
        addReview:async({Title,comments,rating}:addReviewParams)=>{
            patchState(store,{loading:true})
            const product = store.products().find(p=>p.id === store.selectedProductId());
            if(!product){
                patchState(store,{loading:false})
                return
            }
            const review:userReview ={
                    id:crypto.randomUUID(),
                    userImageUrl : 'https://images.unsplash.com/photo-1507003211169-0a5d0157b994',
                    productid:product.id,
                    userName:store.user()?.name || 'Anonymous', 
                    comments,
                    rating,
                    reviewDate:new Date(),
                    Title
            }

            const updatedProduct = produce(store.products(),(draft)=>{
                const index = draft.findIndex(p=>p.id ===product.id);
                draft[index].reviews.push(review);
                draft[index].rating = Math.round((  draft[index].reviews.reduce((acc,r)=>acc + r.rating,0) / draft[index].reviews.length) * 10) / 10;
                draft[index].reviewCount = draft[index].reviews.length;

            }
        );
        await new Promise((resolve)=> setTimeout(resolve,1000));
        patchState(store,{loading:false,products:updatedProduct,writeReview:false});
        toaster.success('Review Added Successfully')

        }
    }))

)