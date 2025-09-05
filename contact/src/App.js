import React, { useEffect, useState } from "react";
import Head from "./Components/head/Head";

export default function App() {
  const[data,setData] = useState([])
  const [loading,setLoading] = useState(false)
  const [count, setCount] = useState(0)
  const [show, setShow] = useState(false)
  const handleClick = () => {
    console.log('Component mounted')
  }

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

const fetchData = async()=>{
  setLoading(true)
  const response = await fetch('https://fakestoreapi.com/products')
  const data = await response.json()
 console.log(data)
 setData(data.slice(0,5))
  setLoading(false)
}

 useEffect(()=>{
      fetchData()
    }
  ,[])

  useEffect(()=>{
    if(count % 5== 0){
      console.log('Count is divided by 5')
      fetchData()
    }
  },[count])
  return (
    <div>
      <button onClick={fetchData}>Get Data</button>
      <br/>
      {
      loading ? <h1>Loading...</h1>:data.length=== 0 ? <h1>No Data Found</h1>:
      data.map((item)=>{
    return(
      <div key={item.id}>
           <h1>{item.title}</h1>
           <p>{item.category}</p>
      </div>
    )
      }
      )}
      {show && <Head />}
      <button onClick={() => setShow(!show)}>Toggle Header</button>
      <button onClick={() => setCount(count + 1)}>Click Me{count}</button>
    </div>
  )
}