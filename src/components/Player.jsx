import { useState } from 'react';

export default function Player({ name, symbol, isActive, onChangeName }) {

    const [userName, setUserName] = useState(name);
    const [isEditing, setIsEditing] = useState(false);

    function handleEditClick() {
        setIsEditing(editing => !editing);
        if (isEditing) {
            onChangeName(symbol, userName);
        }
    }

    function handleNameChange(event) {
        setUserName(event.target.value);
    }


    let playerName = <span className="player-name">{userName}</span>;
    //let btnCaption = 'Edit';

    // If the player is in edit mode, show an input field instead of the name
    // and change the button caption to "Save"

    if (isEditing) {
        playerName = (
            <input
                type="text"
                defaultValue={userName}
                onChange={handleNameChange}
            />
        );
        // btnCaption = 'Save';
    }

    return (
        <li className={isActive ? 'active' : undefined}>
            <span className="player">
                {playerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? 'Save' : 'Edit'}</button>
        </li>
    );
}