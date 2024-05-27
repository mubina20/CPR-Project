import React, { useState, useEffect } from 'react';
import { GameImg, HeaderContainer, HeaderLeft, HeaderLeftBox, HeaderRight, HeaderRightText, LearningMethodText, MethodsContainer, NameInput, TeamCard, TeamCardBottom, TeamCardNumber, TeamContainer } from '../../style';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer4 from '../footer/footer4';

import game1 from '../../assets/game/game1.png';
import game2 from '../../assets/game/game2.png';
import game3 from '../../assets/game/game3.png';
import game4 from '../../assets/game/game4.png';
import game5 from '../../assets/game/game5.png';
import game6 from '../../assets/game/game6.png';
import game7 from '../../assets/game/game7.png';
import game8 from '../../assets/game/game8.png';
import game9 from '../../assets/game/game9.png';
import game10 from '../../assets/game/game10.png';
import game11 from '../../assets/game/game11.png';
import game12 from '../../assets/game/game12.png';
import game13 from '../../assets/game/game13.png';
import game14 from '../../assets/game/game14.png';
import game15 from '../../assets/game/game15.png';

function Team() {
    const location = useLocation();
    const navigate = useNavigate();
    const { number } = location.state || {};
    const [nameInputs, setNameInputs] = useState(Array.from({ length: number }, () => ''));
    const [allInputsFilled, setAllInputsFilled] = useState(false);

    const images = [
        game1, game2, game3, game4, game5, game6,
        game7, game8, game9, game10, game11, game12,
        game13, game14, game15
    ];

    const getRandomImages = (count) => {
        const selectedImages = [];
        const availableImages = [...images];

        for (let i = 0; i < count; i++) {
            const randomIndex = Math.floor(Math.random() * availableImages.length);
            selectedImages.push(availableImages.splice(randomIndex, 1)[0]);
        }

        return selectedImages;
    };

    const [teamImages, setTeamImages] = useState([]);

    useEffect(() => {
        const selectedImages = getRandomImages(number);
        setTeamImages(selectedImages);
    }, [number]);

    const handleInputChange = (index, value) => {
        const newInputs = [...nameInputs];
        newInputs[index] = value;
        setNameInputs(newInputs);
    };

    useEffect(() => {
        const allFilled = nameInputs.every(input => input.trim() !== '');
        setAllInputsFilled(allFilled);
    }, [nameInputs]);

    const handleNextStep = () => {
        if (allInputsFilled) {
            const data = nameInputs.map((name, i) => ({
                name,
                image: teamImages[i]
            }));
            navigate('/experience-mode', { state: { data, number } });
        }
    };
    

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

            <LearningMethodText>
                이름입력
            </LearningMethodText>

            <TeamContainer>
                {teamImages.map((image, i) => {
                    const displayNumber = i + 1 < 10 ? `0${i + 1}` : i + 1;
                    return (
                        <TeamCard key={i}>
                            <TeamCardNumber>
                                {displayNumber}
                            </TeamCardNumber>

                            <TeamCardBottom>
                                <GameImg src={image} alt={`Game ${i}`} />
                                <NameInput
                                    type="text"
                                    placeholder='이름입력'
                                    value={nameInputs[i]}
                                    onChange={(e) => handleInputChange(i, e.target.value)}
                                    style={{
                                        backgroundColor: nameInputs[i] ? '#00DA74' : '#E6E6E6'
                                    }}
                                />
                            </TeamCardBottom>
                        </TeamCard>
                    );
                })}
            </TeamContainer>
            
            <Footer4 allInputsFilled={allInputsFilled} handleNextStep={handleNextStep} number={number}/>
        </MethodsContainer>
    );
}

export default Team;
