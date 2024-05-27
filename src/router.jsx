import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/home'
import LearningMethod from './components/methods/learningMethod'
import VideoTraining from './components/methods/videoTraining'
import ExperientialTraining from './components/methods/experientialTraining'
import Personnel from './components/team/personnel'
import Team from './components/team/team'
import Mode from './components/team/experienceMode'

function RouterComponent() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/methods" element={<LearningMethod/>} />
                <Route path="/video-training" element={<VideoTraining/>} />
                <Route path="/experiential-training" element={<ExperientialTraining/>} />
                <Route path="/personnel" element={<Personnel/>} />
                <Route path="/team" element={<Team/>} />
                <Route path="/experience-mode" element={<Mode/>} />
            </Routes>
        </div>
    )
}

export default RouterComponent