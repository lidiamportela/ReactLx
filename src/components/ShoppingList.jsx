import ShoppingItem from './ShoppingItem';
import './ShoppingList.css';
import { shoppingList } from '../data/shoppingList';


export default function ShoppingList() {
  return (
    <div className="shopping-list">
      <h5 className="fw-bold mb-4">Lista de Compras</h5>
      {shoppingList.map((produto) => (
        <ShoppingItem {...produto} key={produto.id} />
      ))}
    </div>
  );
}