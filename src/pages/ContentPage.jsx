import { useState } from "react";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";
import MainGoal from "../components/MainGoal";
import Card from "../components/Card";
import CourseGoal from "../components/CourseGoal";
import Discount from "../components/Discount";
import Delete from "../components/Delete";
import CardBox from "../components/cards/CardBox";
import ShoppingList from "../components/ShoppingList";
import { goals, userData, cGoalsData } from "../data/ourData";
import Login from "../components/auth/Login";
import FirstComponent from "../components/FirstComponent";

export default function ContentPage() {

  const [count, setCount] = useState(0);

  return (

    <div className="content-page">
      <h2 className="text-center mt-0 mb-5">Conteúdos</h2>
      <ShoppingList />
      <CardBox />

      <CourseGoal {...cGoalsData} />

      <MainGoal objetivo={goals[0]} />
      <MainGoal objetivo={goals[1]} />
      <MainGoal objetivo={goals[2]} />
      <Discount />
      <Delete />
      <Login user="Lidia" />
      <FirstComponent />

      <section id="center">

        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Vamos começar React em SD</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((prev) => prev + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <Card
          firstName={userData.firstName}
          lastName={userData.lastName}
          title={userData.title}
        />
        <Card firstName="Bruno" title="Coordenador" />
        <Card firstName="António" title="Formador" />

      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>

    </div>
  );
}