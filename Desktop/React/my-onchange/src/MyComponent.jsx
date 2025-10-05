import React, { useState } from "react";

function MyComponent() {
    const [name, setName] = useState("kiki");
    const [quantity, setQuantity] = useState(1);
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("");

    const [shipping, setShipping] = useState("");

    function handleNameChange(event){
        setName(event.target.value);
        
    }

    function handleQuantityChange(event){
        setQuantity(event.target.value);
    }

    function handleCommentChange(event){
        setComment(event.target.value);
    }

    function handlePaymentChange(event){
        setPayment(event.target.value)
    }
    function handleShippingChange(event){
        setShipping(event.target.value);
    }

    return(
        <>
        <input  value={name} onChange={handleNameChange} />
        <p>Name: {name} </p>
        <input value={quantity} onChange={handleQuantityChange} type="number" />
        <p>Quantity: {quantity} </p>
        <textarea  onChange={handleCommentChange} placeholder="Enter delivery instructions" value={comment}></textarea>
        <p>Comment: {comment} </p>
        <select name="" id="" value={payment} onChange={handlePaymentChange}>
            <option value="">Select an option</option>
            <option value="Visa">Visa</option>
            <option value="MasterCard">MasterCard</option>
            <option value="PayPal">PayPal</option>          
        <option value="Bitcoin">Bitcoin</option>
        <option value="Cash">Cash</option>
        </select>
                <p>Payment method: {payment} </p>

                <label type="radio" value="Pick Up">
                    <input type="radio" value="Pick Up"
                     checked={shipping=== "Pick Up"}
                     onChange={handleShippingChange} />
                    Pick Up
                    </label><br></br>
                <label >
                     <input type="radio" value="Delivery"
                     checked={shipping=== "Delivery"} onChange={handleShippingChange}/>
                    Delivery
                    </label>
        <p>Shipping: {shipping} </p>


        </>
    );
}
export default MyComponent;