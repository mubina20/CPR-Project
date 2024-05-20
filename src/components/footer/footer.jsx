import React, { useState } from 'react'
import { FooterContainer, Img } from '../../style'
import homeIcon from '../../assets/home-icon.png'
import powerBtn1 from '../../assets/power1.png'
import powerBtn2 from '../../assets/power2.png'

function Footer() {
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true)
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
    }

    return (
        <FooterContainer>
            <img src={homeIcon} alt="" />
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <Img
                src={isHovered ? powerBtn2 : powerBtn1}
                alt="Power Button"
            />
        </div>
        </FooterContainer>
    )
}

export default Footer