import { useRef, useState } from "react"

export default function ToDoApp() {


    const [list, setList] = useState([]);
    const textBox = useRef();

    function handleClick() {
        const tempItem = {
            value: textBox.current.value,
            completed: false
        }
        setList([...list, tempItem])
        console.log(textBox.current.value);
        textBox.current.value = "";
    }
    function deletebutton(index) {
        if (list[index].completed) {
            const updatedlist = [...list]; 
            updatedlist.splice(index, 1);    
            setList(updatedlist);            
        }
    }
    function taskcompletion(index) {
        const updatedlist = [...list];
        updatedlist[index].completed = !updatedlist[index].completed
        setList(updatedlist)
    }
    return (
        <>
            <div className=" h-200 p-25 px-125">
                <div className=" px-5 py-10  rounded-2xl border-2 ">
                    <input type="text" placeholder="Add a new task....." className="border rounded-l w-90 p-2" ref={textBox} />
                    <button onClick={() => { handleClick() }} className="bg-blue-800 text-white mx-5 px-4 py-2 rounded-xl hover:-translate-y-1.5 transition-transform duration-300">Add</button>
                    <ul>
                        {list.map((todo, index) => (
                            <div key={index}>
                                <li >
                                    <fieldset className="fieldset bg-base-100  px-4 py-2">
                                        <label className="label">
                                            <input type="checkbox" className="checkbox checkbox-3xl accent-blue"
                                                checked={todo.completed}
                                                onChange={() => taskcompletion(index)} />
                                            <span className={todo.completed ? "line-through" : ""} >{todo.value}</span>
                                        </label>
                                        <button onClick={() => { deletebutton(index) }}
                                            disabled={!todo.completed}
                                            className="bg-red-600 text-white mx-5 px-2 py-1 ">Delete</button>
                                    </fieldset>
                                </li>
                            </div>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}