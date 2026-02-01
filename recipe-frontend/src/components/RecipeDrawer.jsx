import React, { useMemo, useState } from 'react';
import { Offcanvas, Table, Badge, Row, Col, Card, Collapse } from 'react-bootstrap';
import { FaClock, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const RecipeDrawer = ({ show, onHide, recipe }) => {
    const [expandTime, setExpandTime] = useState(false);

    const nutrition = useMemo(() => {
        if (!recipe?.nutrients) return {};
        try {
            return JSON.parse(recipe.nutrients);
        } catch (e) {
            console.error("Failed to parse nutrients", e);
            return {};
        }
    }, [recipe]);

    if (!recipe) return null;

    return (
        <Offcanvas show={show} onHide={onHide} placement="end" style={{ width: '500px' }}>
            <Offcanvas.Header closeButton className="bg-light border-bottom">
                <div>
                    <Offcanvas.Title className="fw-bold">{recipe.title}</Offcanvas.Title>
                    <Badge bg="secondary" className="mt-1">{recipe.cuisine}</Badge>
                </div>
            </Offcanvas.Header>
            <Offcanvas.Body className="p-4">
            
                <section className="mb-4">
                    <h6 className="fw-bold border-bottom pb-2">Description</h6>
                    <p className="text-muted small">{recipe.description || "No description available."}</p>
                </section>

                
                <section className="mb-4">
                    <div
                        className="d-flex justify-content-between align-items-center mb-2"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setExpandTime(!expandTime)}
                    >
                        <h6 className="fw-bold mb-0">Total Time: {recipe.totalTime} min</h6>
                        {expandTime ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
                    </div>

                    <Collapse in={expandTime}>
                        <div className="bg-light p-3 rounded">
                            <Row className="small">
                                <Col xs={6}><span className="text-muted">Prep Time:</span> <strong>{recipe.prepTime} min</strong></Col>
                                <Col xs={6}><span className="text-muted">Cook Time:</span> <strong>{recipe.cookTime} min</strong></Col>
                            </Row>
                        </div>
                    </Collapse>
                </section>

                {/* Nutrition Table */}
                <section>
                    <h6 className="fw-bold border-bottom pb-2 mb-3">Nutrition Facts</h6>
                    <Card className="border-0 shadow-sm">
                        <Table size="sm" bordered hover className="mb-0 small">
                            <tbody>
                                <tr>
                                    <td className="bg-light fw-medium">Calories</td>
                                    <td>{nutrition.calories || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Carbohydrate</td>
                                    <td>{nutrition.carbohydrateContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Cholesterol</td>
                                    <td>{nutrition.cholesterolContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Fiber</td>
                                    <td>{nutrition.fiberContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Protein</td>
                                    <td>{nutrition.proteinContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Saturated Fat</td>
                                    <td>{nutrition.saturatedFatContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Sodium</td>
                                    <td>{nutrition.sodiumContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Sugar</td>
                                    <td>{nutrition.sugarContent || '-'}</td>
                                </tr>
                                <tr>
                                    <td className="bg-light fw-medium">Fat</td>
                                    <td>{nutrition.fatContent || '-'}</td>
                                </tr>
                            </tbody>
                        </Table>
                    </Card>
                </section>
            </Offcanvas.Body>
        </Offcanvas>
    );
};

export default RecipeDrawer;

