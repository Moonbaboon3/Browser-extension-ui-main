import Header from "./components/Header";
import Main from "./components/main";
import React from "react";
import sun from "./assets/icon-sun.svg"
import moon from "./assets/icon-moon.svg"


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
  
  function toggleTheme(){
        setTheme((prev) => (prev === 'dark' ? 'light' :'dark'));
    }

  function getIcon(){
    console.log(theme);
    return theme === 'dark' ? sun : moon;

  }
    
  return(
<>
  <Header toggleTheme = {toggleTheme} icon={getIcon()} theme = {theme}/>
  <Main/>
</>)

}