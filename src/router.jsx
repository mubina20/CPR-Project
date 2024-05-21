import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import LearningMethod from './components/methods/learningMethod'
import VideoTraining from './components/methods/videoTraining'

function RouterComponent() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/methods" element={<LearningMethod/>} />
                <Route path="/video-training" element={<VideoTraining/>} />
            </Routes>
        </div>
    )
}

export default RouterComponent