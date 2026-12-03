

export default function Extension(props)
{

    return (
        <div className="Extension">
            <div className="Extension-content">
                <img className="Extension-image" src={props.logo} alt = {`${props.name} logo`}></img>
                <div>
                    <h3 id="Extension-name">{props.name}</h3>
                    <p id="Extension-discritpion">{props.description}</p>
                </div>    
            </div>
            <div className="Extension-Buttons">
                <button aria-label={`Remove ${props.name} extension`} id="Remove-button" onClick={props.removeExtension}>Remove</button>
                <label className="switch">
                    <input type="checkbox" onClick={props.toggleActivity} defaultChecked = {props.isActive} 
                    aria-label = {props.isActive? `Disable ${props.name}` : `Enable ${props.name}`} />
                    <span className="slider round"></span>
                </label>
            </div>
        </div>
    )
}