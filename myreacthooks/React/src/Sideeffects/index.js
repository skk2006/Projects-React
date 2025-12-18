import {useEffect, useState} from 'react'

const Sideeffects = () => {
    const [toggle, setToggle] = useState(false)

    const click = () => {
        setToggle(!toggle)
    }

    useEffect(() => {
        document.title = toggle ? "Welcome to react" : "Toggled" 
    },[toggle])
    return (
        <div>
        <h1>React Hooks</h1>
        <button onClick={click} type="button" >Toggle</button>
        {toggle && <p>Learning React from Coursera</p>}
        </div>
    )
}
export default Sideeffects
