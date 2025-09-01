import { createContext, useEffect, useState } from "react";

export const TokenContext = createContext();


export function TokenContextProvider({children}){

    useEffect(() => {
        if(localStorage.getItem("userToken")){
            setToken(localStorage.getItem("userToken"))
            console.log("token : ",localStorage.getItem("userToken"));
            
        }
    },[])

    const  [token, setToken] = useState(null);


    return (
        <TokenContext.Provider value={{token,setToken}}>
            {children}
        </TokenContext.Provider>
    )
}