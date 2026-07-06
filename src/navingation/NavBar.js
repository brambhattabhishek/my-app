import {Link} from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
 
const NavBar = ({title , showButton , BackButton}) => {


 return (

        <div className ="row">

            <div className="header-content">
                <div className="header-left">

              {BackButton && ( 
                    
                    <Link className='back-icon' to='/'>
                        <ArrowBackIcon />    
                    </Link> 
              )}

                 <h1>{title}</h1>


                 
                

                </div>
                <div className="header-right">
                  {showButton && (
                        <Link to={`/Create-form/`}>
                            <button className="create-payment">
                                Create Form
                            </button>
                        </Link>
                    )}
                </div>

            </div>

        
        </div>
        

    );

   

}
export default NavBar;