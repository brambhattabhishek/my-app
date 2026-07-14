

import React, {useState } from "react";
import Table from "./Table";


const SearchBar = ({data, placeholder , page, onPageChange, indexOfFirstUser, indexOfLastUser ,usersPerPage})=> {
    const[filteredData, setFilteredData] = useState([])
    const handleChange = (e) => {
        const filteredUsers = data.filter((user) =>
            user.firstName.includes(e.target.value) ||
            user.age.toString().includes(e.target.value)
        );
        setFilteredData(filteredUsers);
        console.log(`"Search results" \n ${JSON.stringify(filteredUsers)}`);
    };

    return (
        <>  
           <div className="search-bar">
              <div className="search-inputs">
                  <input type="text" placeholder={placeholder} className="search_text"  onChange={handleChange}/>
              </div>
              <Table filteredData={filteredData} data={data} page={page} onPageChange={onPageChange} indexOfFirstUser={indexOfFirstUser} indexOfLastUser={indexOfLastUser} usersPerPage={usersPerPage} />
           </div>
        </>
    );


}
export default SearchBar;
      
            
