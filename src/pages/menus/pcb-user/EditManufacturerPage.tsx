import React, { useState, useEffect, useMemo } from "react";
import { getEditManufacturerData, type ManufacturerData } from "../../../services/menu/PcbUser/EditManufacturerService";
import Pagination from "../../../components/common/Pagination";
import { FaEdit } from "react-icons/fa";
import "../../../assets/styles/dashboardmenu.css"; // Ensure standard container styling

const EditManufacturerPage = () => {
  const [data, setData] = useState<ManufacturerData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Pagination state
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await getEditManufacturerData();
        setData(result);
      } catch (error) {
        console.error("Failed to fetch manufacturer data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const currentData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return data.slice(startIndex, startIndex + itemsPerPage);
  }, [data, currentPage, itemsPerPage]);

  const handleEditClick = (id: string) => {
    console.log("Edit clicked for id:", id);
    // Add real edit logic here later
  };

  return (
    <div className="container mt-4" id="card_comp">
      <div className="bg-white p-4 rounded-3 shadow-sm border mb-4">
        <h3 className="mb-4" id="issuePUCcol"><strong>Edit Manufacturer</strong></h3>
        
        {loading ? (
          <div className="text-center">Loading...</div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-bordered table-striped table-hover text-center align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Manufacturer Code</th>
                    <th>Manufacture Name</th>
                    <th>Status</th>
                    <th>Created By</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.length > 0 ? (
                    currentData.map((item) => (
                      <tr key={item.id}>
                        <td>{item.manufacturerCode}</td>
                        <td className="text-start">{item.manufacturerName}</td>
                        <td>{item.status.toString()}</td>
                        <td>{item.createdBy}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-success border-0"
                            onClick={() => handleEditClick(item.id)}
                            title="Edit"
                          >
                            <FaEdit size="1.2em" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="text-center text-muted">
                        No Data Available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {data.length > 0 && (
              <div className="mt-3">
                <Pagination
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                  totalPage={totalPages}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default EditManufacturerPage;
