import React, { useState} from 'react';
import { Table, Form, InputGroup } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';

const RecipeList = ({ recipes, onFilterChange, onRowClick }) => {

    const [filters, setFilters] = useState({
        title: '',
        cuisine: '',
        rating: '',
        totalTime: '',
        serves: ''
    });

    const handleFilterChange = (field, value) => {
        const newFilters = { ...filters, [field]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

   
    const renderRating = (rating) => {
        return (
            <span className="text-warning d-flex align-items-center gap-1">
                {rating} <FaStar />
            </span>
        );
    };

    if (!recipes && !Object.values(filters).some(Boolean)) return null;

    return (
        <div className="table-responsive bg-white shadow-sm rounded">
            <Table hover className="align-middle mb-0">
                <thead className="bg-light">
                    <tr>
                        <th style={{ width: '35%' }}>Title</th>
                        <th style={{ width: '20%' }}>Cuisine</th>
                        <th style={{ width: '15%' }}>Rating</th>
                        <th style={{ width: '15%' }}>Total Time</th>
                        <th style={{ width: '15%' }}>Serves</th>
                    </tr>

                  
                    <tr className="bg-white">
                        <td>
                            <Form.Control
                                size="sm"
                                placeholder="Filter Title..."
                                value={filters.title}
                                onChange={(e) => handleFilterChange('title', e.target.value)}
                            />
                        </td>
                        <td>
                            <Form.Control
                                size="sm"
                                placeholder="Filter Cuisine..."
                                value={filters.cuisine}
                                onChange={(e) => handleFilterChange('cuisine', e.target.value)}
                            />
                        </td>
                        <td>
                            <Form.Control
                                size="sm"
                                placeholder="Rate (e.g. >=4)"
                                value={filters.rating}
                                onChange={(e) => handleFilterChange('rating', e.target.value)}
                            />
                        </td>
                        <td>
                            <Form.Control
                                size="sm"
                                placeholder="Min (e.g. <=30)"
                                value={filters.totalTime}
                                onChange={(e) => handleFilterChange('totalTime', e.target.value)}
                            />
                        </td>
                        <td>
                            <Form.Control
                                size="sm"
                                placeholder="serves (e.g. <4)"
                                value={filters.serves}
                                onChange={(e) => handleFilterChange('serves', e.target.value)}
                            />
                        </td>
                    </tr>
                </thead>

                
                <tbody>
                    {recipes && recipes.length > 0 ? (
                        recipes.map(recipe => (
                            <tr key={recipe.id} onClick={() => onRowClick(recipe)} style={{ cursor: 'pointer' }}>
                                <td>
                                    <div
                                        className="text-truncate"
                                        style={{ maxWidth: '200px' }}
                                        title={recipe.title}
                                    >
                                        {recipe.title}
                                    </div>
                                </td>
                                <td>{recipe.cuisine}</td>
                                <td>{renderRating(recipe.rating)}</td>
                                <td>{recipe.totalTime} min</td>
                                <td>{recipe.serves}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6" className="text-center py-5 text-muted">
                                <h5>No results found</h5>
                                <p className="small">Try adjusting your filters.</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </Table>
        </div>
    );
};

export default RecipeList;
