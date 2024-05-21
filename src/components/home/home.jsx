import React, { useState } from 'react'
import { useNavigate  } from 'react-router-dom'
import { H1Container, HomeButton, HomeContainer, HomeH1 } from '../../style'
import Footer from '../footer/footer1'
import homeBtn1 from '../../assets/home-btn1.png'
import homeBtn2 from '../../assets/home-btn2.png'

function Home() {
    const [isHovered, setIsHovered] = useState(false)
    const navigate = useNavigate()

    const handleMouseEnter = () => {
        setIsHovered(true)
    }

    const handleMouseLeave = () => {
        setIsHovered(false)
    }

    const handleClick = () => {
        if (isHovered) {
            navigate('/methods')
        }
    };

    return (
        <div>

        <HomeContainer>
            <H1Container>
                <HomeH1>CHANGJOIN</HomeH1> 
                <HomeH1 $big>CPR SIMULATOR</HomeH1>
            </H1Container>
            <div
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                onClick={handleClick}
            >
                <HomeButton
                    src={isHovered ? homeBtn2 : homeBtn1}
                    alt="Button"
                />
            </div>
            <Footer />
        </HomeContainer>
        </div>
    )
}

export default Home