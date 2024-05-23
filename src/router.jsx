import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import LearningMethod from './components/methods/learningMethod'
import VideoTraining from './components/methods/videoTraining'
import ExperientialTraining from './components/methods/experientialTraining'
import Personnel from './components/personnel/personnel'

function RouterComponent() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/methods" element={<LearningMethod/>} />
                <Route path="/video-training" element={<VideoTraining/>} />
                <Route path="/experiential-training" element={<ExperientialTraining/>} />
                <Route path="/personnel" element={<Personnel/>} />
            </Routes>
        </div>
    )
}

export default RouterComponent