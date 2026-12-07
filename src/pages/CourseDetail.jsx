import { useParams } from "react-router-dom";

export default function CourseDetail(){
    // preciso de fazer 1 chamada à API p/ buscar o curso específico,
    // e p/ isso preciso do parâmetro da rota.
    let { name } = useParams();
    console.log(name);

    return<>
    <h2 className="text-center mt-0 mb-5">Detalhes do Curso</h2>

    <p>Nome do Curso:</p>
    <p>Regime</p>
    <p>Conteudo:</p>
    </>
}
 