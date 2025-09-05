import React, { useState } from "react";

export default function App(){
  const [userId,setUserId] = useState('')
  const [userName,setUserName] = useState('')
  const [email,setEmail] = useState('')
  const [phone,setPhone] = useState('')
  const [contacts,setContact] = useState([
    {
      id: 1,
      name : 'Hamza',
      email : 'hami@gmail.com',
      phone : '555-555-555',
    }, {
      id: 2,
      name : 'Asad',
      email : 'asad@gmail.com',
      phone : '333-333-333',
    }, {
      id: 3,
      name : 'Ali',
      email : 'ALI@gmail.com',
      phone : '444-444-444',
    }
  ])

  const onClickHandler=()=>{
    if( userId==''||userName==''||email==''||phone==''){
      return alert('Please fill all the fields')
    }
  let newContact= {
    id:userId,
    name : userName,
    email : email,
    phone : phone
  }
  setContact([...contacts,newContact])
  setUserId('')
  setUserName('')
  setEmail('')
  setPhone('')
  } 
  const onDeleteHandler = (id)=>{
    let newContacts = contacts.filter(item=>item.id !==id)
    setContact(newContacts)
  }

  return(
    <div>
      <h1>Create Contact</h1>
    
      <label>id</label>
      <input  value={userId} type="text" onChange={(e)=>setUserId(e.target.value)}/> 
      <br/>          
      <label>Name</label>
      <input  value={userName} type="text" onChange={(e)=>setUserName(e.target.value)}/>           
      <br/>
      <label>Email</label>
      <input  value={email} type= "text" onChange={(e)=>setEmail(e.target.value)}/>          
      <br/>    
      <label>Phone</label>
       <input  value={phone} type="text" onChange={(e)=>setPhone(e.target.value)}/>         
      <br/>
      <button onClick={onClickHandler}>Add Contact</button>
      <h1>Contact List</h1>
      <table border="1" width="100">
        <thead>
          <tr>
            <th>id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((item)=>{
          return<tr>
            <td>{item.id}</td>
            <td>{item.name}</td>
            <td>{item.email}</td>
            <td>{item.phone}</td>
            <td>
            <button >Edit</button>
            <button onClick={()=>onDeleteHandler(item.id)}>Delete</button>
            </td>
          </tr>})}
        </tbody>
        </table>
    </div>
  )
}

// import React, { useState } from "react";
// export default function App() {
//   const [count, setCount] = useState(0)
//   const increment = () => {
//     setCount(count + 1)
//   }
//   const decrement = () => {
//     if (count == 0){
//       return
//     }
//     setCount(count - 1)
//   }
  
//     const reset = ()=>{
//       setCount(0)
//     }
//   return (
//     <div>
//       <button onClick={decrement}>-</button><span>{count}</span><button onClick={increment}>+</button> <button onClick={reset}>Reset</button>
//     </div>
//   )
// }


//   var [userName,setUserName] = useState("")
//   const clickHandler = (num)=>{
//     alert(num)
//   }
// const onChangeHandler = (e)=>{
// userName = e.target.value
// console.log(e.target.value)  
// }
//   }
//   return(
//     <div>
//       <h1>User Name : {userName}</h1>

//       <input type="text" placeholder="Enter your name" onChange={handleChange}required/>={(e)=>onChangeHandler(e)} />
//       <button onClick={()=>clickHandler(10)}>Click Me</button>
//     </div>
//   )
// }
