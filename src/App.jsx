import { useState } from "react";
import "./App.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import ContentPage from "./pages/ContentPage";
import FrontOffice from "./components/layouts/FrontOffice";
import ErrorPage from "./pages/ErrorPage";
import CoursesList from "./pages/CoursesList";
import CourseDetail from "./pages/CourseDetail";

const routes = createBrowserRouter([
  { path: "/", 
    errorElement: <ErrorPage/>,
    element: <FrontOffice/>,
     children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CoursesList /> },
      { path: "/course-detail/:name", element: <CourseDetail /> },
  ]
  }
]);
 
function App() {
  const [count, setCount] = useState(0);
 
  return <RouterProvider router={routes}/>

  // return (
  //   <>
  //     <ShoppingList />
  //     <CardBox/>
     
  //     <FirstComponent />
  //     <Login user="Lidia" />

  //     {/* <CourseGoal
  //       title="React"
  //       description="aprender aprofundadamente o mundo do FE"
  //     />
  //     <CourseGoal title="C#" description="aprender a criar o backend" />
  //     <CourseGoal title="Web Development" description="Learn the fundamentals of web development with HTML, CSS, and JavaScript." /> */}
  //     <CourseGoal {...cGoalsData} />
  //     {/* OU */}
  //     {/* <CourseGoal
  //       title={cGoalsData.title}
  //       description={cGoalsData.description}
  //     /> */}

  //     <MainGoal objetivo={goals[0]} />
  //     <MainGoal objetivo={goals[1]} />
  //     <MainGoal objetivo={goals[2]} />
  //     <Discount />
  //     <Delete />

  //     <section id="center">
 
  //       <div className="hero">
  //         <img src={heroImg} className="base" width="170" height="179" alt="" />
  //         <img src={reactLogo} className="framework" alt="React logo" />
  //         <img src={viteLogo} className="vite" alt="Vite logo" />
  //       </div>
  //       <div>
  //         <h1>Vamos começar React em SD</h1>
  //         <p>
  //           Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
  //         </p>
  //       </div>
  //       <button
  //         type="button"
  //         className="counter"
  //         onClick={() => setCount((prev) => prev + 1)}
  //       >
  //         Count is {count}
  //       </button>
  //     </section>
 
  //     <div className="ticks"></div>
 
  //     <section id="next-steps">
  //       <Card 
  //       firstName={userData.firstName} 
  //       lastName={userData.lastName} 
  //       title={userData.title} 
  //       />
  //       <Card firstName= "Bruno" title="Coordenador" />
  //       <Card firstName= "António" title="Formador" />

  //     </section>
 
  //     <div className="ticks"></div>
  //     <section id="spacer"></section>
  //   </>
  // );
}
 
export default App;