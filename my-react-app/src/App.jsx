import Header from "./components/Header";
import Main from "./components/main";
import React from "react";



export default function App()
{
  const [theme, setTheme] = React.useState(() =>{
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

  React.useEffect(() => {
        document.documentElement.setAttribute('data-theme' , theme);
        localStorage.setItem('theme', theme);
    }, [theme])
  
  console.log("theme called :", theme)  
  function toggleTheme(){
        setTheme((prev) => (prev === 'dark' ? 'light' :'dark'));
    }
    
  return(
<>
  <Header toggleTheme = {toggleTheme}/>
  <Main/>
</>)

}