import { useState } from 'react';
import './Modal.css';

function Modal()
{
    let [open, setOpen] = useState(false);
    let image = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREIqvGn2H5MdCJUN0_lvC-x6tDhtwSpIcxsWrBAWKcyA&s=10';

    return (
        <div>
            <img src={image}
                className="small" onClick={() => setOpen(true)}
                style={{ display: open ? "none" : "block" }}
            />
            {
                open &&
                (
                    <div>
                        <img src={image}
                            className="big"
                            onClick={() => setOpen(false) }
                        />
                    </div>
                )
            }
        </div>
    )
}
export default Modal;