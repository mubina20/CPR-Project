import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MethodsContainer, HeaderContainer, HeaderLeft, HeaderRight, HeaderRightText, TeamCard, TeamContainer, GameImg, NameInput, HeaderLeftBox, ModeContainer, ModeCard, ModeCardTop } from '../../style';

import background1 from '../../assets/Experience-background/background1.svg';
import background2 from '../../assets/Experience-background/background2.svg';
import background3 from '../../assets/Experience-background/background3.svg';
import background4 from '../../assets/Experience-background/background4.svg';
import background5 from '../../assets/Experience-background/background5.svg';
import background6 from '../../assets/Experience-background/background6.svg';

import background1_1 from '../../assets/Experience-background/background1-1.svg';
import background1_2 from '../../assets/Experience-background/background1-2.svg';
import background1_3 from '../../assets/Experience-background/background1-3.svg';
import background1_4 from '../../assets/Experience-background/background1-4.svg';

function Mode() {
    const location = useLocation();
    const navigate = useNavigate();
    const { data, number } = location.state || {};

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
                <ModeCard>
                    <ModeCardTop>
                        
                    </ModeCardTop>
                </ModeCard>
            </ModeContainer>
        </MethodsContainer>
    );
}

export default Mode
