export default function ShoppingItem({ item, quantidade }) {
  return (
    <p>
      <strong>{item}</strong> - {quantidade}
    </p>
  );
}