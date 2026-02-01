import { useEffect, useState } from 'react'
import './App.css'
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

import { Container } from 'react-bootstrap';
import axios from 'axios';
import RecipeList from './components/RecipeList';
import Pagination from './components/Pagination';
import RecipeDrawer from './components/RecipeDrawer';

const API_URL = 'http://localhost:8080/api/recipes';

function App() {

  const [recipes, setRecipes] = useState([]);

  const [totalElements, setTotalElements] = useState(0);

  const [totalPages, setTotalPages] = useState(0);

  const [currentPage, setCurrentPage] = useState(1);

  const [limit, setLimit] = useState(15); 

  const [loading, setLoading] = useState(false);


  const [showDrawer, setShowDrawer] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);


  const [filters, setFilters] = useState({
    title: '',
    cuisine:'',
    rating: '',
    totalTime: '',
    serves: ''
  });

  const parseFilterValue = (input, defaultOperator = '=') => {
    if (!input) return null;

    const str = String(input).trim();
    if (!str) return null;

    if (str.startsWith('>=')) return { operator: '>=', value: str.substring(2).trim() };
    if (str.startsWith('<=')) return { operator: '<=', value: str.substring(2).trim() };
    if (str.startsWith('=')) return { operator: '=', value: str.substring(1).trim() };
    if (str.startsWith('>')) return { operator: '>', value: str.substring(1).trim() };
    if (str.startsWith('<')) return { operator: '<', value: str.substring(1).trim() };

    return { operator: defaultOperator, value: str };
  };

  useEffect(() => {

    const fetchRecipes = async () => {
      setLoading(true);
      try {
        const { title, cuisine, rating, totalTime, serves } = filters;
        const apiParams = {
          page: currentPage,
          limit: limit,
        };

        if (title) apiParams.title = title;
        if (cuisine) apiParams.cuisine = cuisine;

        if (rating) {
          const parsed = parseFilterValue(rating, '=');
          if (parsed) apiParams.rating = `${parsed.operator}${parsed.value}`;
        }

        if (totalTime) {
          const parsed = parseFilterValue(totalTime, '=');
          if (parsed) apiParams.total_time = `${parsed.operator}${parsed.value}`;
        }

        if (serves) {
          const parsed = parseFilterValue(serves, '=');
          if (parsed) apiParams.serves = `${parsed.operator}${parsed.value}`;
        }

        const response = await axios.get(`${API_URL}/search`, { params: apiParams });
        const data = response.data;

        setRecipes(data.data);
        setTotalElements(data.total);

        setTotalPages(Math.ceil(data.total / limit));

      } catch (error) {
        console.error("Failed to fetch recipes", error);
        setRecipes([]);
      } finally {
        setLoading(false);
      }

      
    };

    fetchRecipes();
  }, [filters, currentPage, limit]);


  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
    setShowDrawer(true);
  };

  return (
    <div className="min-vh-100 bg-light d-flex flex-column">
      <header className="bg-white shadow-sm py-3 mb-4">
        <Container>
          <h1 className="h3 fw-bold m-0 text-dark">Recipe<span className="text-primary">Finder</span></h1>
        </Container>
      </header>

      <Container className="flex-grow-1 pb-5">
        <RecipeList
          recipes={recipes}
          onFilterChange={handleFilterChange}
          onRowClick={handleRowClick}
        />

        {!loading && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalElements={totalElements}
            onPageChange={setCurrentPage}
            limit={limit}
            onLimitChange={setLimit}
          />
        )}
      </Container>

      <RecipeDrawer
        show={showDrawer}
        onHide={() => setShowDrawer(false)}
        recipe={selectedRecipe}
      />


    </div>
  )
}

export default App
