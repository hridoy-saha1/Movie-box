import React, { createContext,  useEffect, useState } from 'react';
import app from '../Firebase/Firebase.config';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth";
import { createUserWithEmailAndPassword } from 'firebase/auth/cordova';
import { LuConstruction } from 'react-icons/lu';

export const AuthContext=createContext();

const auth=getAuth(app);


const AuthProvider = ({children}) => {
     const [user,setUser]=useState(null);
     const [loading,setLoading]=useState(true);
    

    const createUser=(email,password)=>{
        setLoading(true);
        return createUserWithEmailAndPassword(auth,email,password);
        
    }

    const updateUser=(updatedData)=>{
        return updateProfile(auth.currentUser,updatedData);
    }

    
    const LogIn=(email,password)=>{
     
        setLoading(true);
        return signInWithEmailAndPassword(auth,email,password);
    }
    const logOut=()=>{
        return signOut (auth);
    }

    useEffect(() => {
      const unSubscribe=  onAuthStateChanged(auth,(currentUser)=>{
            setUser(currentUser);
            setLoading(false);

        });
        return()=>{
          unSubscribe();
        }
     
    }, [])
    

     const authdata={
        user,
        setUser,
        createUser ,
        logOut,
        LogIn,
        loading,
        setLoading,
        updateUser
     }
    return <AuthContext value={authdata} >{children}</AuthContext>
    ;
};

export default AuthProvider;