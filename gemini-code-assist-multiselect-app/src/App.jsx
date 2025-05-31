import Layout from 'components/Layout';
import Sidebar from 'components/Sidebar';
import Products from 'components/Products';
import { useProducts } from 'hooks/useProducts';
import { useState } from 'react';

export default function App() {
  const products = useProducts();
  const categories = Object.keys(products);
  const [selectedCategories, setSelectedCategories] = useState([]);

  const handleCheck = (category, isChecked) => {
    if (isChecked) {
      setSelectedCategories([...selectedCategories, category]);
    } else {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    }
  };

  return (
    <Layout
      left={<Sidebar categories={categories} onCheck={handleCheck} />}
      right={<Products selectedCategories={selectedCategories} />}
    />
  );
}