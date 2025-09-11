import React, { useState } from "react"

import * as yup from 'yup';

let ContactSchema = yup.object({
  name: yup.string().required().min(3).max(20),
  age: yup.number().required().positive().integer(),
  email: yup.string().required().email(),
  website: yup.string().url().nullable(),
  createdOn: yup.date().default(() => new Date()),
})

export default function App() {
  const [errorMessage,setErrorMessage] = useState('')
  const [userId, setUserId] = useState('')
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const onChangeHandler = async () => {
   try{ const isValid = await ContactSchema.validate({
        id: userId,
        name: userName,
        email: email,
        age : '2',
        phone: phone
      })
      setErrorMessage('')
    console.log(isValid);
     } catch (error){
    console.log(error);
    setErrorMessage(error.message)
  }

}
return (
  <div>
    <h1>Create Contact</h1>
    <span style={{color:'red'}}>{errorMessage}</span>
    <br/>
    <label>id</label>
    <input value={userId} type="text" onChange={(e) => setUserId(e.target.value)} />
    <br />
    <label>Name</label>
    <input value={userName} type="text" onChange={(e) => setUserName(e.target.value)} />
    <br />
    <label>Email</label>
    <input value={email} type="text" onChange={(e) => setEmail(e.target.value)} />
    <br />
    <label>Phone</label>
    <input value={phone} type="text" onChange={(e) => setPhone(e.target.value)} />
    <br />
    <button onClick={onChangeHandler}>Add Contact</button>
  </div>
) 
}






// import React, { useEffect, useState } from "react";
// import Head from "./Components/head/Head";

// export default function App() {
//   const[data,setData] = useState([])
//   const [loading,setLoading] = useState(false)
//   const [count, setCount] = useState(0)
//   const [show, setShow] = useState(false)
//   const handleClick = () => {
//     console.log('Component mounted')
//   }

// useEffect(()=>{
//     console.log('Component mounted')
//   }
// ,[])

// useEffect(()=>{
//   return()=>{
//   console.log('Component unmounted')
//   }
// },[])

//      console.log('Component renderad')

// useEffect(() => {
//   console.log('Count change')
// }, [count,show])

// const fetchData = async()=>{
//   setLoading(true)
//   const response = await fetch('https://fakestoreapi.com/products')
//   const data = await response.json()
//  console.log(data)
//  setData(data.slice(0,5))
//   setLoading(false)
// }

//  useEffect(()=>{
//       fetchData()
//     }
//   ,[])

//   useEffect(()=>{
//     if(count % 5== 0){
//       console.log('Count is divided by 5')
//       fetchData()
//     }
//   },[count])
//   return (
//     <div>
//       <button onClick={fetchData}>Get Data</button>
//       <br/>
//       {
//       loading ? <h1>Loading...</h1>:data.length=== 0 ? <h1>No Data Found</h1>:
//       data.map((item)=>{
//     return(
//       <div key={item.id}>
//            <h1>{item.title}</h1>
//            <p>{item.category}</p>
//       </div>
//     )
//       }
//       )}
//       {show && <Head />}
//       <button onClick={() => setShow(!show)}>Toggle Header</button>
//       <button onClick={() => setCount(count + 1)}>Click Me{count}</button>
//     </div>
//   )
// }