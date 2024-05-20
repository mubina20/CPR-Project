import styled from "styled-components";
import ecgImg from './assets/ecg-img.png'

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
    img{
        margin: 0 50px;
    }
`

export const Img = styled.img`
    width: 134px;
    height: 134px;
    margin: 0 50px;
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