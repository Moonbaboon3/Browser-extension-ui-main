import Extension from "./Extension";
import React from "react";
import Data from "../data.json"


export default function Main()
{
    const[activeTab,setActiveTab] = React.useState('All')
    const [extensions, setExtensions] = React.useState( Data)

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
        setActiveTab('All');
    }

    function toggleInActive()
    {
        setActiveTab('Inactive');
    }
    
    function toggleActive()
    {
        setActiveTab('Active')
    }

    function returnCurrTab()
    {
        return (activeTab === 'All' ? 
        extensionlists : activeTab === 'Active'? 
        activeLists : inactiveLists)

    }

    function msg(string){
        return(
            <h2 className="Empty-list">
                {string}
            </h2>
        )
    }

    return(
        <main>
            <nav>
                <h2>Extensions List</h2>
                <div className="nav-buttons">
                    <button id="All-button" onClick={showAll} aria-pressed = {activeTab === 'All'} className={activeTab === 'All'? 'styleClicked' : 'styleDefault'} >All</button>
                    <button id="Active-button" onClick = {toggleActive} aria-pressed = {activeTab === 'Active'} className={activeTab === 'Active'? 'styleClicked' : 'styleDefault'}>Active</button>
                    <button id="Inactive-button" onClick={toggleInActive} aria-pressed = {activeTab === 'Inactive'}  className={activeTab === 'Inactive'? 'styleClicked' : 'styleDefault'}>Inactive</button>                    
                </div>
            </nav>
            <section>
                {extensionlists.length === 0? msg('Extension list is empty....')  :  returnCurrTab()}
            </section>
        </main>
    )
}