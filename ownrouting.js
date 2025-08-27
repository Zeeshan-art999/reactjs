
import Home from "./pages/home/Home";
import Contact from "./pages/contact/Contact";
import Servies from "./pages/servies/Servies";
import Career from "./pages/career/Career";
import Blogs from "./pages/blogs/Blogs";
function App(){

  let url = window.location.href;
  console.log(url);
  url = url.split('/').pop();
   url = '/' + url;
  console.log(url);

return(
  <div>
 {url == '/' && <Home/>}
 {url == '/servies' && <Servies/>}
 {url == '/career' && <Career/>}
 {url == '/contact' && <Contact/>}
 {url == '/blogs' && <Blogs/>}
 </div>
 )
}
export default App;

