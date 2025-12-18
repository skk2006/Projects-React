import {useState, useEffect} from 'react'

const Test1 = () => {
    const [count , func] = useState("A")
    const click = () => {
        func("c")
    }
    return (
        <div>
        <h1>Hello {count}</h1>
        <button onClick={click}>Click</button>
        </div>
    )
}
export default Test1
