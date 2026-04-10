import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'

const PackagesFlow = lazy(() => import('./pages/PackagesFlow'))

function App() {
    return (
        <Suspense>
            <Routes>
                <Route path="/" element={<PackagesFlow />} />
            </Routes>
        </Suspense>
    )
}

export default App
