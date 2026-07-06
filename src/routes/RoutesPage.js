import SubContainer from '../pages/SubContainer';
import './App.css';

import {BrowserRouter ,Routes , Route} from 'react-router-dom'
import DoSomthing from '../pages/DoSomthing';
import CreateForm from '../pages/CreateForm';

function RoutesPage() {
  
  return (
    <div id='root'>
      

       <BrowserRouter>
       
       <Routes>

          <Route path="/" element = {<SubContainer />}/>
          <Route path="/DoSomthing"  element = {<DoSomthing />} />
          <Route path="/Create-form" element = {<CreateForm  />} />
          <Route path="/Create-form/:id" element = {<CreateForm />} />
        
        </Routes> 
       
       </BrowserRouter>

  
    </div>
  );
}

export default RoutesPage;
