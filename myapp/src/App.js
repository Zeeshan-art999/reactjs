import{ BrowserRouter,Routes,Route} from "react-router";

import Home from "./pages/home/Home";
import Contact from "./pages/contact/Contact";
import Servies from "./pages/servies/Servies";
import Career from "./pages/career/Career";
import Blogs from "./pages/blogs/Blogs";
import Header from "./components/header/Header";

function App(){

  
return(
  <div>
    <BrowserRouter>
    <Header/>
     <Routes> 
      <Route path="/" element={<Home/>}/>
      <Route path="/servies" element={<Servies/>}/>
      <Route path="/contact" element={<Contact/>}/>
      <Route path="/blogs" element={<Blogs/>}/>
      <Route path="/career" element={<Career/>}/>
      <Route path="*" element={<h1> File can't found </h1>}/>
     </Routes>
    </BrowserRouter>
 </div>
 )
}
export default App;







// import Header  from "./components/header/Header";
// import Footer from "./components/footer/Footer";
// import  SideBar from "./components/sidebar/sidebar";
// import "./App.css";
//  var userName = "";
// function App(){
//   let CustomClassName = "abc";
// if (Math.random()>0.5){
//   CustomClassName = "xyz";
// // }
// let grade = '';
// let score = 91;
// if(score > 90){
//   grade = '+A';
// }else if(score > 80){
//   grade='B';
// }else if(score > 70){
//   grade ='C';
// }else{
//   grade ='F';
// }

// let numbers = [1,2,3,4,5]
// let usernames = ['abc','xyz','stv']
// let data = [
//   {
//     name :'abc',
//     email : 'abc@gmail.com',
//     city :'hyderbad'
//   },{
//     name : 'xyz',
//     email : 'xyz@gmail.com',
//     city : 'Faisalabad'
//   }
// ]

//     return(
//       <div>
//         <table style={{width:'100%'}}>
//           <tr>
//             <td>Name:</td>
//             <td>Email:</td>
//             <td>City:</td>
//           </tr>
//           {data.map((item)=>{ 
//             return <tr>
//             <td>{item.name}</td>
//             <td>{item.email}</td>
//             <td>{item.city}</td>
//           </tr>
//           })}

//         </table>



//         {usernames.map((name)=>{
//           return(
//             <h1>(name)</h1>
//           )
//         })
//           }
//       {/* { userName ? <h1>{userName}</h1>:<h2>No user found</h2>}   */}
//         {
//         userName&&
//         <>
//         <h1>Grade:{grade}</h1>
//         <h2>Tag2</h2>
//         <h3>Tag3</h3>
//         <h4>Tag4</h4>
//         {Math.random() > 0.5 && <h5>Tag5</h5>}
//         <h6>Tag6</h6>
//         <p>Paragraph</p>
//         </>
// }       
//        {numbers.map((num)=>{
//         return(
//           <h1>(num)</h1>
//         )
//        })}

       
        {/* <Header/> */}
        {/* <SideBar/> */}
        {/* <h1 className={Math.random() > 0.5 ? 'abc':'xyz'}>Hello WORLD -{userName && 'user is found'}</h1> */}
        {/* <Footer/> */}
//       </div>
//   )
// }
// export default App;
