import Extension from "./Extension";
import React from "react";
import Data from "../data.json"


export default function Main()
{
    
    const [extensions, setExtensions] = React.useState( Data)
    const [showActive , setShowActive ]  = React.useState(false)
    const [showInactive, setShowInactive] = React.useState(false)

    console.log("Hello")
    const extensionlists = extensions.map((extension) => {
        
        return (<Extension 
            key = {extension.name}
            logo = {extension.logo}
            name = {extension.name}
            description = {extension.description}
            isActive = {extension.isActive}
            toggleActivity = {() => toggleActivity(extension.name)}
            removeExtension = {() => removeExtension(extension.name)}
        />)
    })

    let activeLists = extensionlists.filter(item => {return item.props.isActive})
    let inactiveLists = extensionlists.filter(item => {return !item.props.isActive})
    
    
    const styleClicked= {
        backgroundColor : "hsl(3, 86%, 64%)", 
        color : "hsl(225, 23%, 24%)"
    };

    const style = {
        backgroundColor: "hsl(225, 23%, 24%)",
        color: "white"
    };
    
    function toggleActivity(id)
    {
        setExtensions(prevExtension => prevExtension.map(item =>{
            return (item.name === id?( {...item , isActive : !item.isActive}): item)
        }))
        
        
    }
    
    function removeExtension(id)
    {
        setExtensions(prevExtension => prevExtension.filter(item => {
            return (item.name !== id )
        }))
    }
    


    function showAll()
    {
        setShowActive(() => false)
        setShowInactive(() => false)
    }

    function toggleInActive()
    {
        setShowInactive(() => true)
        setShowActive(() => false)
    }
    
    function toggleActive()
    {
        setShowActive(() => true)
        setShowInactive(() => false)
    }

    return(
        <main>
            <nav>
                <h2>Extensions List</h2>
                <div className="nav-buttons">
                    <button id="All-button" onClick={showAll} style={!showActive && !showInactive ? styleClicked : style} >All</button>
                    <button id="Active-button" onClick =  {toggleActive} style={showActive ? styleClicked : style}>Active</button>
                    <button id="Inactive-button" onClick={toggleInActive}  style={showInactive ? styleClicked: style}>Inactive</button>                    
                </div>
            </nav>
            <section>
                {showActive? activeLists : showInactive? inactiveLists : extensionlists}
            </section>
        </main>
    )
}