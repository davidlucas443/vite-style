import React from "react";
import ButtonModule from "./components/ButtonModule";
import ButtonStyled from "./components/ButtonStyled";


export default function App (){
  return (
    <React.Fragment>
      <ButtonStyled text="Styled Button" secondary={false}/>
    </React.Fragment>
  )
}