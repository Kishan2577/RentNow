import { UserContext } from "./UserContext.jsx"
import { useState } from "react";

export default function UserContextProvider({children}){
    const [userData,setUserData] = useState({
    status: true,
    user: {
        id: "84gqFSpky0",
        name: "Kishan Mali",
        email: "k@gmail.com"
    },
    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2OGM5YjAyNGU1MGEwZGI2MTFmZWExZmMiLCJpYXQiOjE3NTg2NTIxNDAsImV4cCI6MTc1ODczODU0MH0.aqIgILpRBXHMEh_dwJR-FXSYuFdi5IfPHrApyuM9UIc"
});

    return(
    <UserContext.Provider value={{userData,setUserData}}>
        {children}
    </UserContext.Provider>
    )
}
