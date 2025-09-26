   
import { ToastContainer } from "react-toastify";
import LoginForm from "../components/loginComponents/LoginForm";
import UserContextProvider from "../contextApi/UserContextProvider.jsx";

const Login = ()=>{
    
    
    return(
        <>
        <UserContextProvider>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="relative">
        {/* Background blur effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
            <LoginForm/>
      </div>
    </div>
          </UserContextProvider> 
        </>
    )
}


export default Login;