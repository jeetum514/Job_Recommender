import React from 'react'
import { useState, useEffect } from 'react';

function Users() {

    const [users,setUsers]= useState([])

    useEffect(() => {
        // setIsLoading(true);
        fetch("http://localhost:3000/all-users")
          .then((res) => res.json())
          .then((data) => {
            // console.log(data)
            setUsers(data);
            // setIsLoading(false);
          });
      }, []);


  return (<>
    <div>Users</div>

    {
        users.map((e)=>{
            return(
                <>
            <h1>{e.uname}</h1>
            <h1>{e.email}</h1>
            </>
                )
        })
    }

  </>

  )
}

export default Users