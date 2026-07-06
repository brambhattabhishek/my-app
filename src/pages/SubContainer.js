
import ApiCall from "../component/ApiCall";

import NavBar from '../navingation/NavBar';

const SubContainer = () => {
  
    return (
        <>
            <NavBar
                title="User Details"
                showButton={true}
                BackButton={false}
                
            />
           
            <div className="sub-container">           
                <div className = "inner-container">
                    
                    <ApiCall/>                    
                </div>
            </div>
        </>
    );

}

export default SubContainer;