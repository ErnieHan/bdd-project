import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)

    const handleClick = () => {
        setCount(count + 1)
    }

    return (
        <div>
            <p data-testid="CounterText" className="mb-2 text-2xl">
                Counter: {count}
            </p>
            <button data-testid="CounterButton" className="btn btn-primary text-2xl" onClick={handleClick}>
                確認
            </button>
        </div>
    )
}

export default Counter
