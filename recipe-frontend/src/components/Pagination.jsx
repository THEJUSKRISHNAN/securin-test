import React from 'react'
import { Pagination as BootstrapPagination, Form, Badge } from 'react-bootstrap';

const Pagination = ({ currentPage, totalPages, totalElements, onPageChange, limit, onLimitChange }) => {

    let items = [];
    const maxPagesToShow = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

    if (endPage - startPage + 1 < maxPagesToShow) {
        startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    if (currentPage > 1) {
        items.push(
            <BootstrapPagination.Prev key="prev" onClick={() => onPageChange(currentPage - 1)} />
        );
    }

   
    if (startPage > 1) {
        items.push(<BootstrapPagination.Item key={1} onClick={() => onPageChange(1)}>1</BootstrapPagination.Item>);
        if (startPage > 2) items.push(<BootstrapPagination.Ellipsis key="e1" />);
    }
    

    for (let number = startPage; number <= endPage; number++) {
        items.push(
            <BootstrapPagination.Item
                key={number}
                active={number === currentPage}
                onClick={() => onPageChange(number)}
            >
                {number}
            </BootstrapPagination.Item>,
        );
    }

    
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) items.push(<BootstrapPagination.Ellipsis key="e2" />);
        items.push(<BootstrapPagination.Item key={totalPages} onClick={() => onPageChange(totalPages)}>{totalPages}</BootstrapPagination.Item>);
    }


    if (currentPage < totalPages) {
        items.push(
            <BootstrapPagination.Next key="next" onClick={() => onPageChange(currentPage + 1)} />
        );
    }

    return (
        <div className="d-flex justify-content-between align-items-center mt-3 bg-white p-3 border rounded shadow-sm">
            <div className="d-flex align-items-center gap-2">
                <span className="text-muted small">Show</span>
                <Form.Select
                    size="sm"
                    value={limit}
                    onChange={(e) => onLimitChange(Number(e.target.value))}
                    style={{ width: '70px' }}
                >
                    <option value={15}>15</option>
                    <option value={20}>20</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                </Form.Select>
                <span className="text-muted small">per page</span>
            </div>

            <div className="text-muted small">
                Total Recipes: <strong>{totalElements}</strong>
            </div>

            <BootstrapPagination className="mb-0">{items}</BootstrapPagination>
        </div>
    );
};

export default Pagination;

