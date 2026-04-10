import { useState } from 'react'

function PackagesFlow() {
    const [confirmed, setConfirmed] = useState(false)

    const handleConfirm = () => {
        setConfirmed(true)
    }

    return (
        <div className="p-8">
            <h1 className="mb-4 text-2xl">PackagesFlow</h1>
            <button className="btn btn-primary" onClick={handleConfirm}>
                確認
            </button>
            <p data-testid="confirm-result" className="mt-4">
                {confirmed ? '已確認' : '尚未確認'}
            </p>
        </div>
    )
}

export default PackagesFlow
