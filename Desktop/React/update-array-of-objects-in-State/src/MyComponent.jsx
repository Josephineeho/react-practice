import React, {useState} from "react";
function MyComponent() {

    const [cars, setCars] = useState([]);
    const [carYear, setCarYear] = useState(new Date().getFullYear());
    const [carMake, setCarMake] = useState("");
    const [carModel, setCarModel] = useState("");

    function handleAddCar(){

        const newCar = {Year: carYear,
                        make: carMake,
                        model: carModel
        };
        setCars(c => [...c, newCar])
        setCarYear(new Date().getFullYear());
        setCarMake("");
        setCarModel("");
    }
 function handleRemoveCar(index){
    setCars(c => c.filter((_, i) => i !== index));
    }    
 function handleYearChange(event) {
    setCarYear(event.target.value)
    }
 function handleMakeChange(event) {
    setCarMake(event.target.value)
    }

 function handleModelChange(event) {
    setCarModel(event.target.value)
    }

    return(
        <div>
            <h2>List of Car object</h2>

            <ul>
        {cars.map((car, index) => 
        <li key={index} onClick={() => handleRemoveCar(index) } >{car.Year} {car.make} {car.model} </li>
        )}
            </ul>
            <input type="number" value={carYear} id="" onChange={ handleYearChange} /> <br /><br />
            <input type="text" value={carMake} id="" onChange={ handleMakeChange} 
                placeholder="Enter Car Make"    /><br /><br />
            <input type="text" value={carModel} id="" onChange={ handleModelChange}
                placeholder="Enter Car Model" /><br /><br />
            <button onClick={handleAddCar}>Add Car</button>    





        </div>

    );

}

export default MyComponent;






