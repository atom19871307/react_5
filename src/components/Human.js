import { useState } from 'react';

function Human()
{
    let [human, setHuman] = useState
    (
            {
                lastName: 'Vercetty',
            firstName: 'Tommy',
                button:'Перевести'
            }
    )
    function translate()
    {
        setHuman
            (
                human.button == 'Перевести' ?
                    { lastName: "Верчетти", firstName: "Томми", button: 'Translate' } : 
                    { lastName: "Vercetty", firstName: "Tommy", button: 'Перевести' }

        )
        /*setHuman
            (
                {
                    lastName: human.button == 'Перевести' ? "Верчетти" : "Vercetty",
                    firstName: human.button == 'Перевести' ? "Томми" : "Tommy",
                    button: human.button == 'Translate' ? 'Перевести' : 'Translate'
                }
            )*/
    }
    return (
        <div>
            <div>{human.firstName} {human.lastName}</div>
            <button onClick={translate}>{human.button}</button>
        </div>
    )
}
export default Human;