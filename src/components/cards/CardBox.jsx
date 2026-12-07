import './cards.css';
import ComponentCard from './ComponentCard';
import { CORE_CONCEPTS } from '../../data/coreConcepts';

export default function CardBox() {
  return (
    <section className="cards-section">
      <h5 className="mb-4">Carregamento de Listas</h5>

      <div className="cards-box">
        {CORE_CONCEPTS.map((item) => (
          // <ComponentCard title={item.title} description={item.description} /> 
          // OU:
          <ComponentCard {...item} key={item.title} />

        ))}
      </div>
    </section>
  );
}



