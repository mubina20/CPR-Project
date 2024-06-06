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
    position: fixed;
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

export const FooterCenter = styled.div`
    margin-right: -400px;
    display: flex;
    gap: 60px;
`

export const FooterCenterBtn1 = styled.div`
    width: 230px;
    height: 75px;
    border-radius: 50px;
    background: linear-gradient(90deg, #FFAB0F 0%, #FFA610 30.5%, #FF9A15 62%, #FF851E 94%, #FF8120 100%);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px 0 40px;
    cursor: pointer;

    color: #FFF;
    font-family: Inter;
    font-size: 36.9px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    img{
        width: 21.6px;
        height: 35.2px;
    }
`

export const FooterCenterBtn2 = styled.div`
    width: 230px;
    height: 75px;
    border-radius: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px 0 40px;
    cursor: pointer;

    color: #B3B3B3;
    font-family: Inter;
    font-size: 37.084px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    img{
        width: 21.6px;
        height: 35.2px;
    }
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
    height: 130px;
    background: linear-gradient(90deg, #00DA74 0%, #00D573 27.6%, #00C972 56.1%, #00B470 85%, #00A76F 100%);
    display: flex;
    align-items: center;
    color: #fff;
    justify-content: space-between;
`

export const HeaderLeft = styled.div`
    margin-left: 50px;
    display: flex;
    gap: 30px;
`

export const HeaderLeftBox = styled.div`
    width: 180px;
    height: 70px;
    background: ${(props) => props.$this ? "#fff" : "transparent"};
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 7px;
    color: ${(props) => props.$this ? "#00DA74" : "#fff"};
    border: 1px solid #fff;
    font-family: Inter;
    font-size: 33px;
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
    font-size: ${(props) => props.$big ? "40px" : "31px"};
    font-weight: 700;
    font-style: normal;
    font-family: Inter;
`

export const MethodsContainer = styled.div`
    background: url(${bgImg});
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    background-attachment: fixed;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 60px;
`

export const LearningMethodText = styled.div`
    background-color: #fff;
    width: 600px;
    height: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 100px;
    color: #4D4D4D;
    font-family: Inter;
    font-size: 80px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    border: 1px solid #EBEBEB;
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
`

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

export const VideoTrainingCard = styled.div`
    position: relative;
    width: 450px;
    height: 450px;
    overflow: hidden;
    transition: transform 0.3s ease-in-out;

    &:hover {
        transform: scale(1.1);
        cursor: pointer;
    }
    &:hover {
        .text {
            color: white;
        }
    }

    &:hover img {
        opacity: 0;
    }

    &:hover .hover-img {
        opacity: 1;
    }
`

export const CardImg = styled.img`
    width: 100%;
    transition: opacity 0.3s ease-in-out;

    &.hover-img {
        position: absolute;
        top: 0;
        left: 0;
        opacity: 0;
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
    border: 4px solid #fff;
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

export const TeamContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 60px; 
`

export const TeamCard = styled.div`
    width: 600px;
    height: 700px;
    background-color: #ffffff94;
    border-radius: 80px;
    border: 8px solid #fff;
`

export const TeamCardNumber = styled.div`
    color: #CCC;
    font-family: Inter;
    font-size: 62px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;
    margin: 20px 40px;
`

export const TeamCardBottom = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 100px;
`

export const NameInput = styled.input`
    width: 80%;
    height: 120px;
    padding: 10px;
    background-color: #E6E6E6;
    border-radius: 100px;
    border: none;
    text-align: center;

    color: #FFF;
    font-family: Inter;
    font-size: 41px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    &::placeholder {
        color: #fff;
    }
    &:focus{
        outline: none;
    }
`

export const GameImg = styled.img`
    width: 250px;
    height: 250px;
`

export const ModeContainer = styled.div`
    display: flex;
    gap: 40px;
`

export const ModeCard = styled.div`
    height: auto;
    background: #ffffff0f;
    border-radius: 50px;
    border: 5px solid #fff;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
`

export const ModeLeftRight = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;
`

export const ModeCardTop = styled.div`
    height: 80px;
    width: 100%;
    background: #fff;
    display: flex;
    align-items: center;
    gap: 15px;
    
    color: #646464;
    font-family: Inter;
    font-size: 40px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;

    img{
        margin-left: 40px;
        width: 40px;
        height: 40px;
    }
`

export const ModeCardBottom = styled.div`
    display: flex;
    align-items: center;
    gap: ${(props) => props.$timeCard ? "25px" : "90px"};
    padding: 50px 50px;
`

export const ExperienceMode = styled.div`
    width: ${(props) => props.$big ? "520px" : "310px"};
    height: 125px;
    background: ${props => props.selected ? '#00DA74' : '#ffffff87'};
    border: 8px solid ${props => props.selected ? '#00DA74' : '#fff'};
    border-radius: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    color: ${props => props.selected ? '#fff' : '4D4D4D'};
    font-family: Inter;
    font-size: 40px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;

    &:hover{
        background: #00DA74;
        color: #fff;
        cursor: pointer;
        border: 8px solid #00DA74;
    }
`

export const ExperienceBackground = styled.div`
    width: 270px;
    height: 145px;
    background: ${props => props.selected ? '#00DA74' : '#ffffff87'};
    border: 8px solid ${props => props.selected ? '#00DA74' : '#fff'};
    border-radius: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;

    color: ${props => props.selected ? '#fff' : '#646464'};
    font-family: Inter;
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    img{
        width: auto;
        height: 90px;
        content: url(${props => props.selected ? props.hoverImg : props.img});
    }

    &:hover {
        background: #00DA74;
        color: #fff;
        border: 8px solid #00DA74;
        cursor: pointer;
        img {
            content: url(${props => props.hoverImg});
        }
    }
`

export const ExperienceBackgroundBottom = styled.div`
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
    padding: 50px 50px;
`

export const ExperienceTime = styled.div`
    color: #646464;
    font-family: Inter;
    font-size: 50px;
    font-style: normal;
    font-weight: 900;
    line-height: normal;
    margin-bottom: 20px;
`

export const ExperienceTimeCard = styled.div`
    background-color: ${props => props.selected ? '#00DA74' : '#ffffff87'};
    width: 250px;
    height: 300px;
    border: 8px solid ${props => props.selected ? '#00DA74' : '#fff'};
    border-radius: 30px;
    margin: 9px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    color: ${props => props.selected ? '#fff' : '#646464'};
    font-family: Inter;
    font-size: 30px;
    font-style: normal;
    font-weight: 400;
    line-height: normal;

    ${props => props.selected && `
        ${ExperienceTime} {
            color: #fff;
        }
    `}

    &:hover{
        background: #00DA74;
        border: 8px solid #00DA74;
        color: #fff;
        cursor: pointer;

        ${ExperienceTime} {
            color: #fff;
        }
    }
`

export const SelectedModeCard = styled(ModeCard)`
    background-color: ${props => props.selected ? '#00DA74' : 'transparent'};
    color: ${props => props.selected ? '#fff' : '#000'};
`

export const ExperienceModeOption = styled(ExperienceMode)`
    background-color: ${props => props.selected ? '#00DA74' : 'transparent'};
    color: ${props => props.selected ? '#fff' : '#000'};
    cursor: pointer;

    &:hover {
        background-color: #00DA74;
        color: #fff;
    }
`




















