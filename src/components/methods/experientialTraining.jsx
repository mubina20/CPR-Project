import React from 'react';
import { CardImg, CardImg2, ExperientialTrainingCard, ExperientialTrainingCardTop, ExperientialTrainingCardTopLevel, ExperientialTrainingCardTopP, ExperientialTrainingCardTopText, FaceImg, HeaderContainer, HeaderLeft, HeaderLeftBox, HeaderRight, HeaderRightText, MethodsContainer, VideoTrainingCardsContainer } from '../../style';

import faceImg1 from '../../assets/face1.svg';
import faceImg2 from '../../assets/face2.svg';
import faceImg3 from '../../assets/face3.svg';

import Footer3 from '../footer/footer3';

function ExperientialTraining() {
    return (
        <MethodsContainer>
            <HeaderContainer>
                <HeaderLeft>
                    <HeaderLeftBox>체험훈련</HeaderLeftBox>
                </HeaderLeft>
                <HeaderRight>
                    <HeaderRightText>CHANGJOIN</HeaderRightText>
                    <HeaderRightText $big>CPR SIMULATOR</HeaderRightText>
                </HeaderRight>
            </HeaderContainer>

            <VideoTrainingCardsContainer>
                <ExperientialTrainingCard>
                    <ExperientialTrainingCardTop>
                        <ExperientialTrainingCardTopLevel>Level 1</ExperientialTrainingCardTopLevel>
                        <ExperientialTrainingCardTopP> [압박깊이 1cm로 조정] </ExperientialTrainingCardTopP>
                    </ExperientialTrainingCardTop>
                    <FaceImg src={faceImg1} alt="Face" />
                </ExperientialTrainingCard>

                <ExperientialTrainingCard>
                    <ExperientialTrainingCardTop>
                        <ExperientialTrainingCardTopLevel>Level 2</ExperientialTrainingCardTopLevel>
                        <ExperientialTrainingCardTopP> [압박깊이 3~4cm로 조정] </ExperientialTrainingCardTopP>
                    </ExperientialTrainingCardTop>
                    <FaceImg src={faceImg2} alt="Face" />
                </ExperientialTrainingCard>

                <ExperientialTrainingCard>
                    <ExperientialTrainingCardTop>
                        <ExperientialTrainingCardTopLevel>Level 3</ExperientialTrainingCardTopLevel>
                        <ExperientialTrainingCardTopP> [압박깊이 5~6cm로 조정] </ExperientialTrainingCardTopP>
                    </ExperientialTrainingCardTop>
                    <FaceImg src={faceImg3} alt="Face" />
                </ExperientialTrainingCard>
            </VideoTrainingCardsContainer>

            <Footer3 />
        </MethodsContainer>
    );
}

export default ExperientialTraining;
