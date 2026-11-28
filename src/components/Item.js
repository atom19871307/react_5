import './Item.css';
import { useState } from 'react';

function Item()
{
	let [item, setItem] = useState([]);
	function addItem()
	{
		setItem
			(
				[
					...item,
					{
						id: item.length,
						value: Math.floor(Math.random() * 10) + 1
					}
				]
			)
	}
	return (
		<div>
			<button onClick={addItem}>Add</button>
			<div className="numbers">
				{
					item.map
						(
							i =>
							(
								<div key={i.id}
									style={{ backgroundColor: i.id % 2 == 0 ? "silver" : "gold" }}
								>
									{i.value}
								</div>
							)
						)
				}
			</div>
		</div>
	)
}
export default Item;