import React from 'react'
import { CardImg, HeaderContainer, HeaderLeft, HeaderRight, HeaderRightText, LearningMethodText, MethodsCard, MethodsCardBottomBox, MethodsCardContainer, MethodsCardImgBg, MethodsContainer } from '../../style'
import Footer from '../footer/footer1'
import experientialTrainingImg from '../../assets/experiential-training-img.png'
import videoTrainingImg from '../../assets/video-training-img.png'
import { Link } from 'react-router-dom'


function LearningMethod() {
    return (
        <MethodsContainer>
            <HeaderContainer>
                <HeaderLeft></HeaderLeft>
                <HeaderRight>
                    <HeaderRightText>CHANGJOIN</HeaderRightText>
                    <HeaderRightText $big>CPR SIMULATOR</HeaderRightText>
                </HeaderRight>
            </HeaderContainer>

            <LearningMethodText>
                교육방법
            </LearningMethodText>
            <MethodsCardContainer>
                <Link to={"/experiential-training"}>
                    <MethodsCard>
                        <CardImg src={experientialTrainingImg} alt="" />
                        <MethodsCardBottomBox>체험 훈련</MethodsCardBottomBox>
                        <MethodsCardImgBg />
                        
                    </MethodsCard>
                </Link>
                <Link to={"/video-training"}>
                    <MethodsCard>
                        <CardImg src={videoTrainingImg} alt="" />
                        <MethodsCardBottomBox>동영상 교육</MethodsCardBottomBox>
                        <MethodsCardImgBg />
                    </MethodsCard>
                </Link>
            </MethodsCardContainer>
            <Footer />
        </MethodsContainer>
    )
}

export default LearningMethod