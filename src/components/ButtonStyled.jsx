import styled from 'styled-components'

const StyledButton = styled.button`background-color: ${(props) => (props.secondary ? "gray" : "orange")};
 color: white;
 border: 10px;`

export default function ButtonStyled({secondary, text}){
    return (
        <StyledButton secondary={secondary}>
        {text}
        </StyledButton>
    )
}
