import React from 'react'
import { CardImg, HeaderContainer, HeaderLeft, HeaderLeftBox, HeaderRight, HeaderRightText, MethodsCardContainer, MethodsContainer, VideoTrainingCard, VideoTrainingCardsContainer, VideoTrainingCardTitle } from '../../style'
import Footer from '../footer/footer1'
import videoTrainingImg1 from '../../assets/video-training1.svg'
import videoTrainingImg2 from '../../assets/video-training2.svg'
import videoTrainingImg3 from '../../assets/video-training3.svg'
import videoTrainingImg4 from '../../assets/video-training4.svg'
import videoTrainingImg5 from '../../assets/video-training5.svg'
import videoTrainingImg6 from '../../assets/video-training6.svg'
import videoTrainingImg1_1 from '../../assets/video-training1-1.svg'
import videoTrainingImg2_1 from '../../assets/video-training2-1.svg'
import videoTrainingImg3_1 from '../../assets/video-training3-1.svg'
import videoTrainingImg4_1 from '../../assets/video-training4-1.svg'
import videoTrainingImg5_1 from '../../assets/video-training5-1.svg'
import videoTrainingImg6_1 from '../../assets/video-training6-1.svg'
import Footer2 from '../footer/footer2'

function VideoTraining() {
    return (
        <MethodsContainer>
            <HeaderContainer>
                <HeaderLeft>
                    <HeaderLeftBox $this>동영상 교육</HeaderLeftBox>
                </HeaderLeft>
                <HeaderRight>
                    <HeaderRightText>CHANGJOIN</HeaderRightText>
                    <HeaderRightText $big>CPR SIMULATOR</HeaderRightText>
                </HeaderRight>
            </HeaderContainer>

            <VideoTrainingCardsContainer>
                <VideoTrainingCard>
                    <CardImg src={videoTrainingImg1} hoverSrc={videoTrainingImg1_1} alt="" />
                    <VideoTrainingCardTitle>영아</VideoTrainingCardTitle>
                </VideoTrainingCard>
                <VideoTrainingCard>
                    <CardImg src={videoTrainingImg2} hoverSrc={videoTrainingImg2_1} alt="" />
                    <VideoTrainingCardTitle>소아</VideoTrainingCardTitle>
                </VideoTrainingCard>
                <VideoTrainingCard>
                    <CardImg src={videoTrainingImg3} hoverSrc={videoTrainingImg3_1} alt="" />
                    <VideoTrainingCardTitle>구조호흡</VideoTrainingCardTitle>
                </VideoTrainingCard>

                <VideoTrainingCard>
                    <CardImg src={videoTrainingImg4} hoverSrc={videoTrainingImg4_1} alt="" />
                    <VideoTrainingCardTitle>성인</VideoTrainingCardTitle>
                </VideoTrainingCard>
                <VideoTrainingCard>
                    <CardImg src={videoTrainingImg5} hoverSrc={videoTrainingImg5_1} alt="" />
                    <VideoTrainingCardTitle>반려동물</VideoTrainingCardTitle>
                </VideoTrainingCard>
                <VideoTrainingCard>
                    <CardImg src={videoTrainingImg6} hoverSrc={videoTrainingImg6_1} alt="" />
                    <VideoTrainingCardTitle>자동심장 충격기</VideoTrainingCardTitle>
                </VideoTrainingCard>
            </VideoTrainingCardsContainer>
            <Footer2 />
        </MethodsContainer>
    )
}

export default VideoTraining