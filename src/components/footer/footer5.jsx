import React, { useState } from 'react'
import { FooterCenter, FooterCenterBtn2, FooterContainer, FooterRight, Img } from '../../style'
import homeIcon from '../../assets/home-icon1.png'
import powerBtn1 from '../../assets/power1.png'
import powerBtn2 from '../../assets/power2.png'
import backBtn from '../../assets/back-btn.png'
import backbtn_1 from '../../assets/back-btn-1.png'
import homeBtn from '../../assets/home-btn.png'
import homeBtn_1 from '../../assets/home-btn-1.png'
import next1 from '../../assets/next1.png'
import next2 from '../../assets/next2.png'
import { useNavigate } from 'react-router-dom'

function Footer5({isNextActive, selectedMode, selectedBackground, selectedTime, selectedEducation, number, data}) {
    const navigate = useNavigate()
    const [isHovered1, setIsHovered1] = useState(false)
    const [isHovered2, setIsHovered2] = useState(false)
    const [isHovered3, setIsHovered3] = useState(false);

    const handleMouseEnter1 = () => {
        setIsHovered1(true)
    }
    const handleMouseLeave1 = () => {
        setIsHovered1(false)
    }

    const handleMouseEnter2 = () => {
        setIsHovered2(true)
    }
    const handleMouseLeave2 = () => {
        setIsHovered2(false)
    }

    const handleMouseEnter3 = () => {
        setIsHovered3(true)
    }
    const handleMouseLeave3 = () => {
        setIsHovered3(false)
    }

    const handleNextStep = () => {
        if (isNextActive) {
            navigate('/nextPage', {
                state: {
                    selectedMode,
                    selectedBackground,
                    selectedTime,
                    selectedEducation,
                    number,
                    data
                }
            });
        }
    }

    return (
        <FooterContainer>
            <img className='left-img' src={homeIcon} alt="" />
            <FooterCenter>
                <FooterCenterBtn2
                    onClick={handleNextStep}
                    active={isNextActive} 
                    disabled={!isNextActive}
                    style={{
                        background: isNextActive ? 'linear-gradient(90deg, #00DA74 0%, #00D573 27.6%, #00C972 56.1%, #00B470 85%, #00A76F 100%)' : 'linear-gradient(276deg, #fff 36.41%, #e7e8e9 88%)',
                        color: isNextActive ? '#fff' : '#666',
                        cursor: isNextActive ? 'pointer' : 'not-allowed'
                    }}
                >
                    다음단계 <img src={isNextActive ? next1 : next2} alt="" />
                </FooterCenterBtn2>
            </FooterCenter>
            <FooterRight>
                <div
                    onMouseEnter={handleMouseEnter3}
                    onMouseLeave={handleMouseLeave3}
                >
                    <Img
                        src={isHovered3 ? homeBtn_1 : homeBtn}
                        alt="Power Button"
                    />
                </div>
                <div
                    onMouseEnter={handleMouseEnter1}
                    onMouseLeave={handleMouseLeave1}
                >
                    <Img
                        src={isHovered1 ? backbtn_1 : backBtn}
                        alt="Power Button"
                    />
                    
                </div>
                <div
                    onMouseEnter={handleMouseEnter2}
                    onMouseLeave={handleMouseLeave2}
                >
                    <Img
                        src={isHovered2 ? powerBtn2 : powerBtn1}
                        alt="Power Button"
                    />
                    
                </div>
            </FooterRight>
        </FooterContainer>
    )
}

export default Footer5