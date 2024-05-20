import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import LearningMethod from './components/methods/learningMethod'

function RouterComponent() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/methods" element={<LearningMethod/>} />
            </Routes>
        </div>
    )
}

export default RouterComponent