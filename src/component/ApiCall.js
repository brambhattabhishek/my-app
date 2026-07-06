import React, { useEffect, useState } from "react";
import SearchBar from "./SearchBar";


const ApiCall = () => {
    const [users, setUser] = useState([]);
    const [page, setPage] = useState(1);
    const usersPerPage = 5;
    useEffect(() => {
        const users =
            JSON.parse(sessionStorage.getItem("users")) || [];

        setUser(users);
    }, []);
        
    const indexOfLastUser = page * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
  

    console.log(`"Current Users" \n ${JSON.stringify(users)}`);
    const handlePageChange = (event, value) => {
                setPage(value);
    };

    
    return (
        <>  
        
            <div className="layout-row justify-content-center mt-50">
                <div className="layout-column w-30">
                    <SearchBar placeholder="Search..." usersPerPage={usersPerPage} data={users} page={page} onPageChange={handlePageChange} indexOfFirstUser={indexOfFirstUser} indexOfLastUser={indexOfLastUser} />
                </div>
            </div>
    
        </>
    );
};

export default ApiCall;