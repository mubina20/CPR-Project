import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MethodsContainer, HeaderContainer, HeaderLeft, HeaderRight, HeaderRightText, HeaderLeftBox, ModeContainer, ModeCard, ModeCardTop, ExperienceMode, ModeCardBottom, ModeLeftRight, ExperienceBackground, ExperienceBackgroundBottom, ExperienceTime, ExperienceTimeCard } from '../../style'

import background1 from '../../assets/Experience-background/background1.svg'
import background2 from '../../assets/Experience-background/background2.svg'
import background3 from '../../assets/Experience-background/background3.svg'
import background4 from '../../assets/Experience-background/background4.svg'
import background5 from '../../assets/Experience-background/background5.svg'
import background6 from '../../assets/Experience-background/background6.svg'

import background01 from '../../assets/Experience-background/background01.svg'
import background02 from '../../assets/Experience-background/background02.svg'
import background03 from '../../assets/Experience-background/background03.svg'
import background04 from '../../assets/Experience-background/background04.svg'
import background05 from '../../assets/Experience-background/background05.svg'
import background06 from '../../assets/Experience-background/background06.svg'

import background1_1 from '../../assets/Experience-background/background1-1.svg'
import background1_2 from '../../assets/Experience-background/background1-2.svg'
import background1_3 from '../../assets/Experience-background/background1-3.svg'
import background1_4 from '../../assets/Experience-background/background1-4.svg'
import Footer5 from '../footer/footer5'

const backgrounds = [
    { default: background1, hover: background01, label: '해안가' },
    { default: background2, hover: background02, label: '운동장' },
    { default: background3, hover: background03, label: '공사현장' },
    { default: background4, hover: background04, label: '건물 내' },
    { default: background5, hover: background05, label: '길가' },
    { default: background6, hover: background06, label: '지하철' }
]

const times = [
    { time: '1', episode1: '30x4회', episode2: '120회', necessary: '유효압박필요' },
    { time: '2', episode1: '30x7회', episode2: '210회', necessary: '유효압박필요' },
    { time: '4', episode1: '30x14회', episode2: '420회', necessary: '유효압박필요' },
    { time: '6', episode1: '30x21회', episode2: '630회', necessary: '유효압박필요' },
]

function Mode() {
    const location = useLocation()
    const { data, number } = location.state || {}

    const [selectedMode, setSelectedMode] = useState(null)
    console.log('selectedMode', selectedMode)

    const [selectedBackground, setSelectedBackground] = useState(null)
    console.log('selectedBackground', selectedBackground)

    const [selectedTime, setSelectedTime] = useState(null)
    console.log('selectedTime', selectedTime)

    const [selectedEducation, setSelectedEducation] = useState(null)
    console.log('selectedEducation', selectedEducation)

    const isNextActive = selectedMode && selectedBackground && selectedTime && selectedEducation

    return (
        <MethodsContainer>
            <HeaderContainer>
                <HeaderLeft>
                    <HeaderLeftBox>체험훈련</HeaderLeftBox>
                    <HeaderLeftBox>Level 3</HeaderLeftBox>
                    <HeaderLeftBox>개별훈련</HeaderLeftBox>
                    <HeaderLeftBox $this>인원 | {number}명</HeaderLeftBox>
                </HeaderLeft>
                <HeaderRight>
                    <HeaderRightText>CHANGJOIN</HeaderRightText>
                    <HeaderRightText $big>CPR SIMULATOR</HeaderRightText>
                </HeaderRight>
            </HeaderContainer>

            <ModeContainer>
                <ModeLeftRight>
                    <ModeCard>
                        <ModeCardTop>
                            <img src={background1_1} alt="" />
                            <span>체험모드</span>
                        </ModeCardTop>
                        <ModeCardBottom>
                            <ExperienceMode selected={selectedMode === '트레이닝'} onClick={() => setSelectedMode('트레이닝')}>
                                트레이닝
                            </ExperienceMode>
                            <ExperienceMode selected={selectedMode === '게임'} onClick={() => setSelectedMode('게임')}>
                                게임
                            </ExperienceMode>
                        </ModeCardBottom>
                    </ModeCard>

                    <ModeCard>
                        <ModeCardTop>
                            <img src={background1_3} alt="" />
                            <span>체험배경</span>
                        </ModeCardTop>
                        <ExperienceBackgroundBottom>
                            {backgrounds.map((bg, index) => (
                                <ExperienceBackground 
                                    key={index}
                                    hoverImg={bg.hover}
                                    selected={selectedBackground === bg.label} onClick={() => setSelectedBackground(bg.label)}
                                >
                                    <img src={bg.default} alt="" />
                                    <span>{bg.label}</span>
                                </ExperienceBackground>
                            ))}
                        </ExperienceBackgroundBottom>
                    </ModeCard>
                </ModeLeftRight>
                <ModeLeftRight>
                    <ModeCard>
                        <ModeCardTop>
                            <img src={background1_2} alt="" />
                            <span>체험시간</span>
                        </ModeCardTop>
                        <ModeCardBottom $timeCard>
                            {times.map((value, index) => (
                                <ExperienceTimeCard 
                                    key={index}
                                    selected={selectedTime === value.time}
                                    onClick={() => setSelectedTime(value.time)}
                                >
                                    <ExperienceTime>{value.time}분</ExperienceTime>
                                    <span>{value.episode1}</span>
                                    <span>{value.episode2}</span>
                                    <span>{value.necessary}</span>
                                </ExperienceTimeCard>
                            ))}
                        </ModeCardBottom>
                    </ModeCard>

                    <ModeCard>
                        <ModeCardTop>
                            <img src={background1_4} alt="" />
                            <span>추가교육</span>
                        </ModeCardTop>
                        <ModeCardBottom>
                            <ExperienceMode 
                                selected={selectedEducation === '가슴압박'} 
                                onClick={() => setSelectedEducation('가슴압박')}
                            >
                                가슴압박
                            </ExperienceMode>
                            <ExperienceMode 
                                $big 
                                selected={selectedEducation === '가슴압박 + 인공호흡'} 
                                onClick={() => setSelectedEducation('가슴압박 + 인공호흡')}
                            >
                                가슴압박 + 인공호흡
                            </ExperienceMode>
                        </ModeCardBottom>
                    </ModeCard>
                </ModeLeftRight>
            </ModeContainer>
            <Footer5 
                isNextActive={isNextActive}
                selectedMode={selectedMode}
                selectedBackground={selectedBackground}
                selectedTime={selectedTime}
                selectedEducation={selectedEducation}
                number={number}
                data={data}
            />
        </MethodsContainer>
    )
}

export default Mode
