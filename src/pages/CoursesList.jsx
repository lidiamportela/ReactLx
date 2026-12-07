import { Link } from "react-router-dom";
import "./CoursesList.css";

const courses = [
    { name: "Software Developer", slug: "sd" },
    { name: "Data Analyst", slug: "da" },
];

export default function CoursesList() {
    return (
        <section className="mx-auto" style={{ maxWidth: "600px" }}>
            <h2 className="text-center mt-0 mb-5">Lista de Cursos</h2>

            <ul className="list-unstyled d-flex flex-column gap-3 text-start">
                {courses.map((course) => (
                    <li key={course.slug}>
                        <Link
                            to={`/course-detail/${course.slug}`}
                            className="course-card d-flex justify-content-between align-items-center p-3 rounded text-decoration-none"
                        >
                            <span>{course.name}</span>
                            <span>Ver detalhe →</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );

    // return <>
    //     <p>Lista de Cursos</p>
    //     <ul>
    //         <li>Software Developer <Link to='/course-detail/sd'>aqui</Link></li>
    //         <li>Data Analyst <Link to='/course-detail/da'>aqui</Link></li>
    //     </ul>
    // </>

}