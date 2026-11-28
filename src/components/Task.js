function Task(props)
{
	return (
		<div className="task" style={{ textDecoration: !props.task.done ? '' : 'line-through' }} >
			{props.task.text}
			<button onClick={() => props.DONE(props.index)} >DONE</button>
			<button onClick={() => props.deleteTask(props.index)} >DEL</button>
		</div>
	)
}
export default Task;