import styled from "styled-components";
import ecgImg from './assets/ecg-img.png'
import bgImg from "./assets/bg-img.png"

export const HomeContainer = styled.div`
    background: url(${ecgImg}) 0px 0px / 100% 100% no-repeat;
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`

export const FooterContainer = styled.div`
    width: 100%;
    position: absolute;
    bottom: 60px;
    display: flex;
    margin: 0 50px;
    justify-content: space-between;
    align-items: center;
    .left-img{
        margin: 0 50px;
    }
`

export const FooterRight = styled.div`
    display: flex;
    gap: 50px;
    margin: 0 50px;
`

export const Img = styled.img`
    width: 134px;
    height: 134px;
    cursor: pointer;
`

export const HomeButton = styled.img`
    margin-top: 100px;
    width: 250px;
    height: 250px;
    cursor: pointer;
`

export const H1Container = styled.div`
    margin-top: -200px;
    display: flex;
    flex-direction: column;
    align-items: center;
`

export const HomeH1 = styled.h1`
    color: white;
    font-size: ${(props) => props.$big ? "270px" : "150px"};
    line-height: 0px;
`

export const HeaderContainer = styled.div`
    position: fixed;
    top: 0;
    width: 100%;
    height: 90px;
    background: linear-gradient(90deg, #00DA74 0%, #00D573 27.6%, #00C972 56.1%, #00B470 85%, #00A76F 100%);
    display: flex;
    align-items: center;
    color: #fff;
    justify-content: space-between;
`

export const HeaderLeft = styled.div`
    margin-left: 50px;
`

export const HeaderLeftBox = styled.div`
    width: 164.061px;
    height: 48.937px;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 7px;
    color: #00DA74;
    font-family: Inter;
    font-size: 29px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;

`

export const HeaderRight = styled.div`
    display: flex;
    flex-direction: column;
    align-items: end;
    justify-content: center;
    z-index: 11;
    margin-right: 65px;
`

export const HeaderRightText = styled.div`
    font-size: ${(props) => props.$big ? "32px" : "18px"};
    font-weight: 700;
    font-style: normal;
    font-family: Inter;
`

export const MethodsContainer = styled.div`
    background: url(${bgImg}) 0px 0px / 100% 100% no-repeat;
    height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 60px;
`

export const LearningMethodText = styled.div`
    background-color: #fff;
    width: 400px;
    height: 105.475px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50px;
    color: #4D4D4D;
    font-family: Inter;
    font-size: 62px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
`

export const MethodsCardContainer = styled.div`
    display: flex;
    gap: 100px;
`

export const MethodsCardImgBg = styled.div`
    position: absolute;
    width: 100%;
    height: 100%;
    background: #00c9729e;
    z-index: 122;
    top: 0;
    display: none;
`;
export const MethodsCardBottomBox = styled.div`
    position: absolute;
    width: 100%;
    height: 118px;
    background: #B4B4B4;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #FFF;
    font-family: Inter;
    font-size: 60px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    z-index: 125;
`
export const MethodsCard = styled.div`
    position: relative;
    width: 605px;
    height: 616px;
    opacity: 0.7;
    border-radius: 60px;
    overflow: hidden;

    &:hover ${MethodsCardImgBg} {
        display: flex;
        cursor: pointer;
    }
    &:hover ${MethodsCardBottomBox} {
        background: #00DA74;
        cursor: pointer;
    }
`

export const VideoTrainingCardsContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 60px; 
`

export const VideoTrainingCard = styled.div`
    position: relative;
    width: 450px;
    height: 450px;
    display: flex;
    justify-content: center;
    align-items: center;

`

export const VideoTrainingCardTitle = styled.div`
    position: absolute;
    width: 240px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    color: #646464;
    font-family: Inter;
    font-size: 58.286px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
`

export const CardImg = styled.img`
    width: 100%;
    transition: transform 0.3s ease;
    &:hover {
        content: url(${props => props.hoverSrc});
        transform: scale(1.1);
        cursor: pointer;
    }
    &:hover + ${VideoTrainingCardTitle} {
        color: #fff;
        cursor: pointer;
    }
`

export const ExperientialTrainingCardTop = styled.div`
    width: 100%;
    height: 230px;
    font-size: 18px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
`

export const ExperientialTrainingCardTopLevel = styled.div`
    color: #00DA74;
    font-family: Inter;
    font-size: 4.7rem;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
`

export const ExperientialTrainingCardTopP = styled.div`
    color: #646464;
    font-family: Inter;
    font-size: 2.5rem;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
`

export const ExperientialTrainingCard = styled.div`
    position: relative;
    display: flex;
    background: #fff;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    border: 1px solid #fff;
    border-radius: 60px;
    width: 700px; 
    height: 1000px; 
    overflow: hidden;

    &:hover {
        border: 4px solid #00DA74;
        cursor: pointer;
    }
    &:hover ${ExperientialTrainingCardTop} {
        background: #00DA74;
    }
    &:hover ${ExperientialTrainingCardTopLevel} {
        color: #fff;
    }
    &:hover ${ExperientialTrainingCardTopP} {
        color: #fff;
    }
`

export const FaceImg = styled.img`
    width: 450px;
    height: 450px;
    position: absolute;
    bottom: 170px;
`

export const PersonnelContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(10, 1fr);
    gap: 30px;
    padding: 20px;
`

export const NumberItem = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 200px;
    height: 200px;
    background-color: #fff;
    border-radius: 50px;

    color: #666;
    font-family: Inter;
    font-size: 55px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    border: 5px solid #ccc;  

    &:hover {
        background-color: #00DA74;
        color: #fff;
        cursor: pointer;
        border: none; 
    }
`














