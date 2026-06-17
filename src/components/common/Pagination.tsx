import "../../assets/styles/Pagination.css"
type Props = {
  currentPage: number;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
  totalPage: number;
};

const Pagination = ({ currentPage, setCurrentPage, totalPage }: Props) => {
  return (
    <div className="Pagination-color">
    <div className="col-md-6 col-lg-12 d-flex justify-content-center">
      <ul className="pagination custom-pagination mb-0">

        {/* Previous */}
        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            Previous
          </button>
        </li>

        {/* Numbers */}
        {[...Array(totalPage)].map((_, i) => (
          <li
            key={i}
            className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
          >
            <button
              className="page-link"
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          </li>
        ))}

        {/* Next */}
        <li className={`page-item ${currentPage === totalPage ? "disabled" : ""}`}>
          <button
            className="page-link"
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            Next
          </button>
        </li>

      </ul>
    </div>
    </div>
  );
};

export default Pagination;