import { useEffect, useState } from "react";
import type { Account }from "../../helpers/types";
import { Http } from "../../config/api";
import { useNavigate } from "react-router-dom";

export const useAuth = ():[Account | null, (acc:Account ) => void]=>{
    const [user,setUser] = useState<Account | null>(null);
    const navigate = useNavigate();
    useEffect(()=>{
        Http.get<{user:Account}>('/auth/user')
        .then((response)=>{
            setUser(response.data.user);
        }).catch(()=>{
            navigate('/')
        })

        
    }, )
    return [user,setUser];
    
}