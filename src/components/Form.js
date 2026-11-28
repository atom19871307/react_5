import { useState } from 'react';

function Form(props)
{
	let [value, setValue] = useState('');

	let sendSubmit = e =>
	{
		e.preventDefault();
		props.addTask(value);
		setValue('');
	}

	return (
		<div>
			<form onSubmit={sendSubmit} >
				<input type="text"
					className="input"
					value={value}
					onChange={e => setValue(e.target.value)}
				/>
			</form>
		</div>
	)
}
export default Form;