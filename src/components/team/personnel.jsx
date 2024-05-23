import React from 'react';
import { HeaderContainer, HeaderLeft, HeaderLeftBox, HeaderRight, HeaderRightText, LearningMethodText, MethodsContainer, NumberItem, PersonnelContainer } from '../../style';

import Footer3 from '../footer/footer3';
import { Link, useNavigate } from 'react-router-dom';

function Personnel() {
    const navigate = useNavigate();
    const numbers = Array.from({ length: 40 }, (_, i) => i + 1);
    const borderColors = ['#fff', '#9df2ca', '#44e89c', '#04ca6e'];

    const handleClick = (number) => {
        navigate('/team', { state: { number } });
    };

    return (
        <MethodsContainer>
            <HeaderContainer>
                <HeaderLeft>
                    <HeaderLeftBox>체험훈련</HeaderLeftBox>
                    <HeaderLeftBox>Level 3</HeaderLeftBox>
                    <HeaderLeftBox $this>개별훈련</HeaderLeftBox>
                </HeaderLeft>
                <HeaderRight>
                    <HeaderRightText>CHANGJOIN</HeaderRightText>
                    <HeaderRightText $big>CPR SIMULATOR</HeaderRightText>
                </HeaderRight>
            </HeaderContainer>

            <LearningMethodText>
                체험인원
            </LearningMethodText>

            <PersonnelContainer>
                {numbers.map((number, index) => {
                    const rowIndex = Math.floor(index / 10); 
                    const borderColor = borderColors[rowIndex % borderColors.length]; 

                    return (
                        <NumberItem
                            key={number}
                            style={{ borderColor }}
                            onClick={() => handleClick(number)}
                        >
                            {number}
                        </NumberItem>
                    );
                })}
            </PersonnelContainer>
            
            <Footer3 />
        </MethodsContainer>
    );
}

export default Personnel;
