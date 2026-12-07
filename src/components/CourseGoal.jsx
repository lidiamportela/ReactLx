import ButtonComponent from './ButtonComponent';
import './CourseGoal.css';
import { useState } from "react";
import { EXAMPLES } from "../data/coreConcepts";

// export default function CourseGoal(props) {
//   return (
//     <div className ="course-goal">
//       <h2>TITLE: {props.title}</h2>
//       <p>DESCRIPTION: {props.description}</p>
//     </div>
//   );
// }

export default function CourseGoal({ title = 'Software Engineering', description }) {

    //HOOKS DO REACT: USESTATE
    const [myCourse, setMyCourse] = useState("components");

    function handleClick(message) {
        setMyCourse(message);
        alert(message);
    }



    return (
        <div className="course-goal">
            <h2>{title}</h2>
            <p>{description}</p>
            <menu>
                <ButtonComponent isActive={myCourse ==='jsx'} functionForClick={() => handleClick('jsx')}>
                    JSX </ButtonComponent>
                <ButtonComponent isActive={myCourse ==='props'} functionForClick={() => handleClick('props')}>
                    Props </ButtonComponent>
                <ButtonComponent isActive={myCourse ==='state'} functionForClick={() => handleClick('state')}>
                    State </ButtonComponent>
            </menu>
            <div>
                {!myCourse ? (
                    <p>Selecciona uma opção:</p>
                ) : (
                    <div>
                        <p>{EXAMPLES[myCourse].title}</p>
                        <p>{EXAMPLES[myCourse].description}</p>
                        <p>{EXAMPLES[myCourse].code}</p>
                    </div>
                )}
            </div>
        </div>
    );
}