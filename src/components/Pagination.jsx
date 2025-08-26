import React from 'react'

export const Pagination = ({ productsPerPage, setCurrentPage, currentPage, totalProducts }) => {
  let pageNumbers = [];
  for (let i = 1; i <= Math.ceil(totalProducts / productsPerPage); i++) {
    pageNumbers.push(i);
  }
  

  const onPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  
  const onNextPage = () => {
    if (currentPage < pageNumbers.length) {
      setCurrentPage(currentPage + 1);   
    }
  };
  const onSpecificPage=(number)=>{
   setCurrentPage(number)
  }

  console.log(currentPage);
  return (
    <>
      <nav
        className="pagination is-centered mb-6"
        role="navigation"
        aria-label="pagination">
        <a 
          href="#" 
          className={`pagination-previous ${(currentPage==1)?'is-disabled':null} `}
          onClick={onPreviousPage}
          >Previous</a>
        <a 
          href="#" 
          className={`pagination-next ${(currentPage>=pageNumbers.length)?'is-disabled':null}`}
          onClick={onNextPage}
          >Next page</a>
        <ul className="pagination-list">
          {pageNumbers.map((number, index) => (
            <li key={index} >
              <a
                onClick={()=>onSpecificPage(number)}
                href="#"
                className={`pagination-link ${(number==currentPage)?'is-current':null} `}
                aria-label="Goto page 1">
                {number}
              </a>
            </li>
          ))}
        
        </ul>
      </nav>
    </>
  )
}
