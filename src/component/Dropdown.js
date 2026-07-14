import { useState } from "react";

const Dropdown = ({showCity , showDropDwon, city, setCity}) => {
    
    const options = [
        { value: "Delhi", label: "Delhi" },
        { value: "Mumbai", label: "Mumbai" },
        { value: "Ahmedabad", label: "Ahmedabad" },
        { value: "Bangalore", label: "Bangalore" },
        { value: "Chennai", label: "Chennai" },
        { value: "Kolkata", label: "Kolkata" },
        { value: "Hyderabad", label: "Hyderabad" },
        { value: "Pune", label: "Pune"},
        { value: "Jaipur", label: "Jaipur" },
        { value: "Lucknow", label: "Lucknow" },
        { value: "Kanpur", label: "Kanpur" },
        { value: "Nagpur", label: "Nagpur" },
    ];

    

    const handleCityChange = (event) => {
       setCity(event.target.value);
    }
    return(
        <> 
          {showCity ? city : ""}
    { showDropDwon && (
                <fieldset className="pd_input_txt">
                    <label>City Name </label>
                    <select className="input_text"
                        value={typeof city === "string" ? city : ""}
                        onChange={handleCityChange}
                    > 
                        <option value="">Select a city</option>
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </fieldset>
         ) }
        </>
    );

}
export default Dropdown;