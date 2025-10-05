import React, {useState, useEffect, useRef} from "react";

function MyComponent() {

    const inputRef1 = useRef(null);
    const inputRef2 = useRef(null);
    const inputRef3 = useRef(null);

    // useEffect(() => {
    //     console.log("Component Rendered")
    // });

    function handleClick1(){

        inputRef1.current.focus();
        inputRef1.current.style.backgroundColor = "yellow";
        inputRef2.current.style.backgroundColor = "green";
        inputRef3.current.style.backgroundColor = "white";

        console.log(ref.current)

    }

    function handleClick2() {
        inputRef2.current.focus();
        inputRef1.current.style.backgroundColor = "pink";
        inputRef2.current.style.backgroundColor = "red";
        inputRef3.current.style.backgroundColor = "orange";
        console.log(ref.current);
    }

    function handleClick3() {
        inputRef3.current.focus();
        inputRef3.current.style.backgroundColor = "blue";
    }


    return(
        <div>
        <button onClick={handleClick1}>
            Click me 1!
        </button><br />

        <input ref={inputRef1}  /><br /><br />

        <button onClick={handleClick2}>
            Click me 2!
        </button><br />

        <input ref={inputRef2}  /><br /><br />

        <button onClick={handleClick3}>
            Click me 3!
        </button><br />

        <input ref={inputRef3}  />        
        </div>
    );






}

export default MyComponent;