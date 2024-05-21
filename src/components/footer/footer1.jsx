import React, { useState } from 'react'
import { FooterContainer, Img } from '../../style'
import homeIcon from '../../assets/home-icon.png'
import homeIcon1 from '../../assets/home-icon1.png'
import powerBtn1 from '../../assets/power1.png'
import powerBtn2 from '../../assets/power2.png'
import { useLocation } from 'react-router-dom'

function Footer() {
    const [isHovered, setIsHovered] = useState(false);
    const location = useLocation();

    const handleMouseEnter = () => {
        setIsHovered(true)
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
    }

    const homeIconSrc = location.pathname === '/' ? homeIcon : homeIcon1;

    return (
        <FooterContainer>
            <img className='left-img' src={homeIconSrc} alt="" />
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <Img
                src={isHovered ? powerBtn2 : powerBtn1}
                alt="Power Button"
                className='left-img'
            />
        </div>
        </FooterContainer>
    )
}

export default Footer