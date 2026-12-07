import ButtonComponent from "./ButtonComponent.jsx";

// Primeiro Componente
export default function FirstComponent() {
  return (
    <>
      {/* <p>Primeiro componente de React!</p> */}
      
      <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
 
    </>
  );
}