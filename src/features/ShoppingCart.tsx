import { useState } from 'react';

interface CartItem{
    id:string,
    name:string,
    price:number,
    quantity:number
}
export function ShoppingCart(){
    const[items, setItems]= useState<CartItem[]>([
        {
            id:"1",
            name:"Face Serum",
            price:250,
            quantity:1
    },
{
            id:"2",
            name:"Lakme Moisturiser",
            price:350,
            quantity:2
}
]);

function handleIncreaseQty(id:string){
    setItems(items.map(item=>item.id ==id?{
        ...item, quantity:item.quantity+1
    }:item))

}

const calculateTotal= (item:CartItem)=>item.price *item.quantity;
const cartTotal=items.reduce((sum, item)=>{return sum+calculateTotal(item)
},0)
if(items.length===0){
    return(
        <div className='max-w-5xl '>
            <h1>Shopping cart is empty.</h1>
        </div>
    )
}
    return(

        <div className='max-w-5xl text-center'>
            <h1 className='underline text-2xl' >Shopping Cart Page</h1>
            <div className='flex gap-4 justify-center'>
                {
                    items.map((item)=>{
                        return(
                            <div key={item.id} className='p-4 border-2 border-amber-400 my-8'>
                                <p>Name:{item.name}</p>
                                <p>
                                 Price:<span className='text-red-500'>{item.price}   </span></p>
                                <div>
                                <p>Quantity:{item.quantity}</p>
                                <button onClick={()=>handleIncreaseQty(item.id)} className='bg-indigo-400 p-2 text-sm text-white rounded-md cursor-pointer'>Increase Qty</button>
                                <p>Amount:{calculateTotal(item)}</p>
                              
                                </div>
                                
                            </div>
                        )
                    })
                    
                }
               
            </div>
            <p>Total Amount:{cartTotal}</p>
        </div>
    )
}