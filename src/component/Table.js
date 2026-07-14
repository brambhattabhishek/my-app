import { Link } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import { Pagination, Stack } from "@mui/material";
import Dropdown from "./Dropdown";

const Table = ({ data ,filteredData , page, onPageChange, indexOfFirstUser, indexOfLastUser, usersPerPage }) => {
 

  
    const paginatedListing = filteredData.length > 0 ? filteredData.slice(indexOfFirstUser, indexOfLastUser) : data.slice(indexOfFirstUser, indexOfLastUser);
    return (
        <>  
    
            <ul>
                <li className="column-data">{console.log("data", data)}
                        <div className="table-cell">Id</div>
                        <div className="table-cell">FirstName</div>
                        <div className="table-cell">LastName</div>
                        <div className="table-cell">MiddleName</div>
                        <div className="table-cell">Age</div>
                        <div className="table-cell">Action</div>
                        <div className="table-cell">City</div>
                    </li>
              {paginatedListing.length !== 0 ? (
                <div className="dataResults">
                    {paginatedListing.map((value, key)=>{
                        return (
                            <li key={key} className="list-data">
                                <div className="table-cell">{value.id}</div>
                                <div className="table-cell">{value.firstName}</div>
                                <div className="table-cell">{value.lastName}</div>
                                <div className="table-cell">{value.middleName}</div>
                                <div className="table-cell">{value.age}</div>
                                <div className="table-cell">
                                    <Link to={`/Create-form/${value.id}`}>
                                        <EditIcon />
                                    </Link>
                                </div>

                                <div className="table-cell">
                                    {typeof value.city === "string" ? value.city : ""}
                                </div> 
                                
                            </li>


                        );
                    })}
                </div>
            ) : (
                <div className="no-results">No results found</div>
            )}
            </ul>
          
            <Stack
                    spacing={2}
                    sx={{
                        mt: 3,
                        alignItems: "center",
                    }}
                >
                    <Pagination
                        count={Math.ceil(data.length / usersPerPage)}
                        page={page}
                        onChange={onPageChange}
                        color="primary"
                    />
                </Stack>


        </>
    );

}

export default Table;