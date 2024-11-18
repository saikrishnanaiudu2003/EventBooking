import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Button,
  Skeleton,
  Paper,
  TablePagination,
  TextField, // Importing TextField component for search input
} from "@mui/material";
import "./index.css";

const PendingPartners = () => {
  // Dummy data for the table
  const [partners, setPartners] = useState([]);
  const [selectedPartners, setSelectedPartners] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: "partnerName", direction: "asc" });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(9);
  const [loading, setLoading] = useState(true); // To track loading state
  const [searchTerm, setSearchTerm] = useState(""); // State for the search term

  // Simulating data fetch (Replace with actual API call)
  useEffect(() => {
    setTimeout(() => {
      setPartners([
        { id: 1, partnerName: "Emily Brown", businessName: "Elegant Events", location: "Phoenix", email: "emily.brown@example.com", joinDate: "2023-09-18", kycStatus: "Pending" },
        { id: 1, partnerName: "Chris Lee", businessName: "Event Prodigy", location: "San Francisco", email: "chris.lee@example.com", joinDate: "2024-01-17", kycStatus: "Pending" },
        { id: 3, partnerName: "Jane Smith", businessName: "Elite Events", location: "Los Angeles", email: "jane.smith@example.com", phone: "987-654-3210", joinDate: "2024-02-01", kycStatus: "Pending" },
        { id: 4, partnerName: "Emily Brown", businessName: "Elegant Events", location: "Phoenix", email: "emily.brown@example.com", joinDate: "2023-09-18", kycStatus: "Pending" },
        { id: 5, partnerName: "Olivia Davis", businessName: "Wedding & Event Planners", location: "Austin", email: "olivia.davis@example.com", joinDate: "2024-03-02", kycStatus: "Pending" },
        { id: 6, partnerName: "Emily Brown", businessName: "Elegant Events", location: "Phoenix", email: "emily.brown@example.com", joinDate: "2023-09-18", kycStatus: "Pending" },
        { id: 7, partnerName: "Emily Brown", businessName: "Elegant Events", location: "Phoenix", email: "emily.brown@example.com", joinDate: "2023-09-18", kycStatus: "Pending" },

      ]);
      setLoading(false); // Simulate loading complete after 2 seconds
    }, 2000);
  }, []);

  // Filter partners based on search term
  const filteredPartners = partners.filter((partner) => {
    return (
      (partner.partnerName?.toLowerCase().includes(searchTerm.toLowerCase()) || '') ||
      (partner.email?.toLowerCase().includes(searchTerm.toLowerCase()) || '') ||
      (partner.phone?.toLowerCase().includes(searchTerm.toLowerCase()) || '') ||
      (partner.kycStatus?.toLowerCase().includes(searchTerm.toLowerCase()) || '')
    );
  });
  

  // Handle Select All/Unselect All
  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedPartners(filteredPartners.map((partner) => partner.id));
    } else {
      setSelectedPartners([]);
    }
  };

  // Handle Single Row Select
  const handleSelect = (event, id) => {
    if (event.target.checked) {
      setSelectedPartners((prevSelected) => [...prevSelected, id]);
    } else {
      setSelectedPartners((prevSelected) => prevSelected.filter((partnerId) => partnerId !== id));
    }
  };

  // Handle Sorting
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sortedData = [...filteredPartners].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });
    setPartners(sortedData);
  };

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0); // Reset to first page
  };

  return (
    <div className="partners-dashboard-head">
      <div className="line-text">
        <h1 className="dashboard-head">All Event Partners</h1>
        <p className="para-text">Let&apos;s dive in and get things done.</p>
      </div>

      {/* Search Filter Input */}
   <div className="table-header-card"> 
   <input type="text"
        label="Search"
        variant="outlined"
        fullWidth
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-card"
        placeholder="Search"
      />
    </div>

      {/* Table with MUI components */}
<TableContainer className="table-card" component={Paper}>
  <Table  aria-label="partner table">
    <TableHead >
      <TableRow className="table-backgrond">
        <TableCell>
          <Checkbox
            checked={filteredPartners.length > 0 && selectedPartners.length === filteredPartners.length}
            onChange={handleSelectAll}
            sx={{ cursor: "pointer",color: "white" }}
          />
        </TableCell>
        <TableCell sx={{ cursor: "pointer",color:"white" }} onClick={() => handleSort("partnerName")}>
          Partner Name
        </TableCell>
        <TableCell sx={{ cursor: "pointer",color: "white" }} onClick={() => handleSort("businessName")}>
          Event Business Name
        </TableCell>
        <TableCell sx={{ cursor: "pointer",color: "white" }} onClick={() => handleSort("location")}>
          Location
        </TableCell>
        <TableCell sx={{ cursor: "pointer",color: "white" }} onClick={() => handleSort("email")}>
          Email
        </TableCell>
        <TableCell sx={{ cursor: "pointer",color: "white" }} onClick={() => handleSort("joinDate")}>
          Join Date
        </TableCell>
        <TableCell sx={{ cursor: "pointer",color: "white" }} onClick={() => handleSort("kycStatus")}>
          KYC Status
        </TableCell>
        <TableCell  sx={{ cursor: "pointer",color: "white" }}>Actions</TableCell>
      </TableRow>
    </TableHead>

    <TableBody>
      {loading ? (
        // Skeleton loaders for each column
        Array.from({ length: 9 }).map((_, index) => (
          <TableRow key={index}>
            <TableCell>
              <Skeleton variant="circular" width={20} height={20} />
            </TableCell>
            <TableCell><Skeleton variant="text" width="150px" /></TableCell>
            <TableCell><Skeleton variant="text" width="200px" /></TableCell>
            <TableCell><Skeleton variant="text" width="120px" /></TableCell>
            <TableCell><Skeleton variant="text" width="180px" /></TableCell>
            <TableCell><Skeleton variant="text" width="120px" /></TableCell>
            <TableCell><Skeleton variant="text" width="100px" /></TableCell>
            <TableCell sx={{ display: "flex" }}>
              <Skeleton sx={{ marginRight: "20px" }} variant="rectangular" width="80px" height={30} />
              <Skeleton sx={{ marginRight: "20px" }} variant="rectangular" width="80px" height={30} />
            </TableCell>
          </TableRow>
        ))
      ) : (
        // Render actual data if not loading
        filteredPartners.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((partner) => (
          <TableRow key={partner.id}>
            <TableCell>
              <Checkbox
                checked={selectedPartners.includes(partner.id)}
                onChange={(event) => handleSelect(event, partner.id)}
              />
            </TableCell>
            <TableCell>{partner.partnerName}</TableCell>
            <TableCell>{partner.businessName}</TableCell>
            <TableCell>{partner.location}</TableCell>
            <TableCell>{partner.email}</TableCell>
            <TableCell>{partner.joinDate}</TableCell>
            <TableCell>
              <p
                style={{
                  backgroundColor: partner.kycStatus === "Approved"
                    ? "#26BF94"
                    : partner.kycStatus === "Pending"
                    ? "#FFC107"
                    : partner.kycStatus === "Rejected"
                    ? "#FF0000"
                    : "transparent",
                  color: "white",
                  textAlign: "center",
                  padding: "5px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                {partner.kycStatus}
              </p>
            </TableCell>
            <TableCell>
              <Button variant="contained" color="primary" size="small" sx={{ mr: 1 }}>
                Edit
              </Button>
              <Button variant="outlined" color="error" size="small">
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))
      )}
    </TableBody>
  </Table>
  <TablePagination
        rowsPerPageOptions={[9, 25, 50]}
        component="div"
        count={filteredPartners.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
</TableContainer>


      {/* Pagination */}
    
    </div>
  );
};

export default PendingPartners;
