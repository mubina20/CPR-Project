import React, { useState } from 'react'
import { FooterContainer, FooterRight, Img } from '../../style'
import homeIcon from '../../assets/home-icon1.png'
import powerBtn1 from '../../assets/power1.png'
import powerBtn2 from '../../assets/power2.png'
import backBtn from '../../assets/back-btn.png'
import backbtn_1 from '../../assets/back-btn-1.png'

function Footer2() {
    const [isHovered1, setIsHovered1] = useState(false);
    const [isHovered2, setIsHovered2] = useState(false);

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

    return (
        <FooterContainer>
            <img className='left-img' src={homeIcon} alt="" />
            <FooterRight>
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

export default Footer2