import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Package,
  Boxes,
  ShoppingCart,
  Trash2,
  BarChart3,
  Plus,
  Bell,
  Search,
  AlertTriangle
} from "lucide-react";

import "./App.css";

function App() {

  const [dashboard, setDashboard] = useState(null);

  const [products, setProducts] = useState([]);
  const [expiring, setExpiring] = useState([]);
  const [stock, setStock] = useState([]);
  const [sales, setSales] = useState([]);
  const [waste, setWaste] = useState([]);

  const [activePage, setActivePage] = useState("Dashboard");
  const [showNotifications, setShowNotifications] = useState(false);

  // Add Product
  const [productName, setProductName] = useState("");
  const [category, setCategory] = useState("");

  // Add Stock
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantityReceived, setQuantityReceived] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");

  const [expiryMethod, setExpiryMethod] = useState("date");
const [shelfLife, setShelfLife] = useState("");

  // Add Sale
  const [selectedBatch, setSelectedBatch] = useState("");
  const [quantitySold, setQuantitySold] = useState("");
  const [saleDate, setSaleDate] = useState("");

  // Add Waste
const [wasteBatch, setWasteBatch] = useState("");
const [quantityWasted, setQuantityWasted] = useState("");
const [wasteReason, setWasteReason] = useState("");
const [wasteDate, setWasteDate] = useState("");
const [wastedAmount, setWastedAmount] = useState("");

  useEffect(() => {

    fetch("https://smartshelf-backend-t5t0.onrender.com/dashboard/summary")
      .then(response => response.json())
      .then(data => setDashboard(data));

    fetch("https://smartshelf-backend-t5t0.onrender.com/products")
      .then(response => response.json())
      .then(data => setProducts(data));

    fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches/expiring")
      .then(response => response.json())
      .then(data => setExpiring(data));

    fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches")
      .then(response => response.json())
      .then(data => setStock(data));

    fetch("https://smartshelf-backend-t5t0.onrender.com/sales")
      .then(response => response.json())
      .then(data => setSales(data));

    fetch("https://smartshelf-backend-t5t0.onrender.com/waste")
      .then(response => response.json())
      .then(data => setWaste(data));

  }, []);

  // Add Product
  const addProduct = () => {

    if (productName === "" || category === "") {
      alert("Please enter product name and category.");
      return;
    }

    fetch("https://smartshelf-backend-t5t0.onrender.com/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        productName: productName,
        category: category
      })
    })
      .then(response => response.text())
      .then(data => {

        alert(data);

        fetch("https://smartshelf-backend-t5t0.onrender.com/products")
          .then(response => response.json())
          .then(data => setProducts(data));

        setProductName("");
        setCategory("");
      });
  };
  // Delete Product
const deleteProduct = (product) => {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${product.productName}"?`
  );

  if (!confirmed) {
    return;
  }

  fetch(`https://smartshelf-backend-t5t0.onrender.com/products/${product.productId}`, {
    method: "DELETE"
  })
    .then(response => response.text())
    .then(message => {
      alert(message);

      // Refresh products only after successful deletion
      if (message === "Product deleted successfully!") {
        fetch("https://smartshelf-backend-t5t0.onrender.com/products")
          .then(response => response.json())
          .then(data => setProducts(data));
      }
    })
    .catch(error => {
      console.error("Error deleting product:", error);
      alert("Could not delete the product. Please check the backend.");
    });
};

  // Add Stock
  const addStock = () => {

  if (
    selectedProduct === "" ||
    quantityReceived === "" ||
    unitPrice === "" ||
    purchaseDate === ""
  ) {
    alert("Please fill all stock details.");
    return;
  }


  // Calculate expiry date from shelf life
  let finalExpiryDate = expiryDate;


  if (expiryMethod === "shelfLife") {

    if (shelfLife === "" || Number(shelfLife) <= 0) {
      alert("Please enter the shelf life.");
      return;
    }

    const date = new Date(`${purchaseDate}T12:00:00`);

date.setDate(date.getDate() + Number(shelfLife));

finalExpiryDate = date.toISOString().split("T")[0];
  }


  // Direct expiry date
  if (
    expiryMethod === "date" &&
    expiryDate === ""
  ) {
    alert("Please enter the expiry date.");
    return;
  }
fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    productId: Number(selectedProduct),
    quantityReceived: Number(quantityReceived),
    quantityRemaining: Number(quantityReceived),
    unitPrice: Number(unitPrice),
    purchaseDate: purchaseDate,
    expiryDate: finalExpiryDate
  })
})
  .then(response => response.text())
  .then(data => {
    alert(data);

    // Refresh inventory
    fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches")
      .then(response => response.json())
      .then(data => setStock(data));

    // Refresh expiring products
    fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches/expiring")
      .then(response => response.json())
      .then(data => setExpiring(data));

    // Clear form
    setSelectedProduct("");
    setQuantityReceived("");
    setUnitPrice("");
    setPurchaseDate("");
    setExpiryDate("");
    setShelfLife("");
    setExpiryMethod("date");
  });
};
  // Add Sale
  const addSale = () => {

    if (
      selectedBatch === "" ||
      quantitySold === "" ||
      saleDate === ""
    ) {
      alert("Please fill all sale details.");
      return;
    }

    fetch("https://smartshelf-backend-t5t0.onrender.com/sales", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        batchId: Number(selectedBatch),
        quantitySold: Number(quantitySold),
        saleDate: saleDate
      })
    })
      .then(response => response.text())
      .then(data => {

        alert(data);

        // Refresh sales
        fetch("https://smartshelf-backend-t5t0.onrender.com/sales")
          .then(response => response.json())
          .then(data => {
            setSales(data);
          });

        // Refresh stock
        fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches")
          .then(response => response.json())
          .then(data => {
            setStock(data);
          });

        // Refresh expiring products
        fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches/expiring")
          .then(response => response.json())
          .then(data => {
            setExpiring(data);
          });

        // Clear form
        setSelectedBatch("");
        setQuantitySold("");
        setSaleDate("");
      });
  };

    // Add Waste
  const addWaste = () => {

    if (
      wasteBatch === "" ||
      quantityWasted === "" ||
      wasteReason === "" ||
      wasteDate === "" ||
      wastedAmount === ""
    ) {
      alert("Please fill all waste details.");
      return;
    }

    fetch("https://smartshelf-backend-t5t0.onrender.com/waste", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        batchId: Number(wasteBatch),
        quantityWasted: Number(quantityWasted),
        reason: wasteReason,
        wasteDate: wasteDate,
        wastedAmount: Number(wastedAmount)
      })
    })
      .then(response => response.text())
      .then(data => {

        alert(data);

        // Refresh waste records
        fetch("https://smartshelf-backend-t5t0.onrender.com/waste")
          .then(response => response.json())
          .then(data => {
            setWaste(data);
          });

        // Refresh stock
        fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches")
          .then(response => response.json())
          .then(data => {
            setStock(data);
          });

        // Refresh expiring products
        fetch("https://smartshelf-backend-t5t0.onrender.com/stock-batches/expiring")
          .then(response => response.json())
          .then(data => {
            setExpiring(data);
          });

        // Refresh dashboard
        fetch("https://smartshelf-backend-t5t0.onrender.com/dashboard/summary")
          .then(response => response.json())
          .then(data => {
            setDashboard(data);
          });

        // Clear form
        setWasteBatch("");
        setQuantityWasted("");
        setWasteReason("");
        setWasteDate("");
        setWastedAmount("");
      });
  };

  // Create expiry notifications
const expiryNotifications = expiring.map(batch => {

  const today = new Date();
  const expiry = new Date(batch.expiryDate);

  today.setHours(0, 0, 0, 0);
  expiry.setHours(0, 0, 0, 0);

  const difference =
    Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

  let message;

  if (difference < 0) {
    message = "Already expired";
  } else if (difference === 0) {
    message = "Expires today";
  } else if (difference === 1) {
    message = "Expires tomorrow";
  } else {
    message = `Expires in ${difference} days`;
  }

  return {
    ...batch,
    message: message
  };
});

  if (!dashboard) {
    return <div className="loading">Loading Dashboard...</div>;
  }

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="logo">

          <div className="logo-icon">
            <Boxes size={24} />
          </div>

          <div>
            <h2>SmartShelf</h2>
            <span>Food Analytics</span>
          </div>

        </div>

        <nav className="sidebar-menu">

          <p className="menu-title">MENU</p>

          <button
            className={
              activePage === "Dashboard"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() => setActivePage("Dashboard")}
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            className={
              activePage === "Products"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() => setActivePage("Products")}
          >
            <Package size={19} />
            Products
          </button>

          <button
            className={
              activePage === "Inventory"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() => setActivePage("Inventory")}
          >
            <Boxes size={19} />
            Inventory
          </button>

          <button
            className={
              activePage === "Sales"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() => setActivePage("Sales")}
          >
            <ShoppingCart size={19} />
            Sales
          </button>

          <button
            className={
              activePage === "Waste"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() => setActivePage("Waste")}
          >
            <Trash2 size={19} />
            Waste Records
          </button>

          <button
            className={
              activePage === "Analytics"
                ? "menu-item active"
                : "menu-item"
            }
            onClick={() => setActivePage("Analytics")}
          >
            <BarChart3 size={19} />
            Analytics
          </button>

        </nav>

        <div className="sidebar-bottom">

          <div className="alert-box">

            <AlertTriangle size={20} />

            <div>
              <strong>{expiring.length} Expiring</strong>
              <span>Products need attention</span>
            </div>

          </div>

        </div>

      </aside>


      {/* MAIN CONTENT */}

      <main className="main">

        {/* TOP BAR */}

        <header className="topbar">

          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              placeholder="Search products..."
            />

          </div>

          <div className="topbar-right">

            <div className="notification-container">

  <button
    className="notification"
    onClick={() =>
      setShowNotifications(!showNotifications)
    }
  >
    <Bell size={20} />

    {expiring.length > 0 && (
      <span></span>
    )}
  </button>


  {showNotifications && (

    <div className="notification-panel">

      <h3>Expiry Notifications</h3>

      {expiryNotifications.length === 0 ? (

        <p className="no-notifications">
          No products are expiring soon.
        </p>

      ) : (

        expiryNotifications.map(batch => (

          <div
            className="notification-item"
            key={batch.batchId}
          >

            <AlertTriangle size={18} />

            <div>

              <strong>
                {batch.productName}
              </strong>

              <p>
                Batch #{batch.batchId} — {batch.message}
              </p>

            </div>

          </div>

        ))

      )}

    </div>

  )}

</div>

            <div className="profile">

              <div className="profile-avatar">
                A
              </div>

              <div>
                <strong>Admin</strong>
                <small>Shop Manager</small>
              </div>

            </div>

          </div>

        </header>


        {/* PAGE CONTENT */}

        <div className="content">


          {/* DASHBOARD */}

          {activePage === "Dashboard" && (

            <>

              <div className="page-heading">

                <div>
                  <h1>Dashboard Overview</h1>
                  <p>Monitor your inventory and food waste.</p>
                </div>

                <button
                  className="primary-button"
                  onClick={() => setActivePage("Products")}
                >
                  <Plus size={18} />
                  Add Product
                </button>

              </div>


              <div className="stats">

                <div className="stat-card">

                  <div className="stat-icon products-icon">
                    <Package size={22} />
                  </div>

                  <div>
                    <span>Total Products</span>
                    <h2>{products.length}</h2>
                  </div>

                </div>


                <div className="stat-card">

                  <div className="stat-icon stock-icon">
                    <Boxes size={22} />
                  </div>

                  <div>
                    <span>Total Stock</span>

                    <h2>
                      {stock.reduce(
                        (total, item) =>
                          total + item.quantityRemaining,
                        0
                      )}
                    </h2>

                  </div>

                </div>


                <div className="stat-card">

                  <div className="stat-icon waste-icon">
                    <Trash2 size={22} />
                  </div>

                  <div>
                    <span>Wasted Quantity</span>
                    <h2>
                      {dashboard.totalWastedQuantity}
                    </h2>
                  </div>

                </div>


                <div className="stat-card">

                  <div className="stat-icon loss-icon">
                    ₹
                  </div>

                  <div>
                    <span>Financial Loss</span>

                    <h2>
                      ₹{dashboard.totalWastedAmount}
                    </h2>

                  </div>

                </div>

              </div>


              <div className="dashboard-grid">

                <section className="panel">

                  <div className="panel-header">

                    <div>
                      <h2>Expiring Soon</h2>
                      <p>Products requiring attention</p>
                    </div>

                    <AlertTriangle size={20} />

                  </div>


                  {expiring.length === 0 ? (

                    <div className="empty">
                      No products are expiring soon.
                    </div>

                  ) : (

                    <div className="table-wrapper">

                      <table>

                        <thead>

                          <tr>
                            <th>Product</th>
                            <th>Batch</th>
                            <th>Remaining</th>
                            <th>Expiry</th>
                          </tr>

                        </thead>

                        <tbody>

                          {expiring.map(batch => (

                            <tr key={batch.batchId}>

                              <td>
                                <strong>
                                  {batch.productName}
                                </strong>
                              </td>

                              <td>
                                #{batch.batchId}
                              </td>

                              <td>
                                {batch.quantityRemaining}
                              </td>

                              <td>
                                <span className="expiry-badge">
                                  {batch.expiryDate}
                                </span>
                              </td>

                            </tr>

                          ))}

                        </tbody>

                      </table>

                    </div>

                  )}

                </section>


                <section className="panel">

                  <div className="panel-header">

                    <div>
                      <h2>Waste by Reason</h2>
                      <p>Current waste breakdown</p>
                    </div>

                    <Trash2 size={20} />

                  </div>
                  <div className="waste-list">
                    {dashboard.wasteByReason.map(
                      (item, index) => (

                        <div
                          className="waste-row"
                          key={index}
                        >
                          <span>
                            {item.reason}
                          </span>
                          <strong>
                            {item.total_quantity}
                          </strong>
                        </div>

                      )
                    )}

                  </div>

                </section>

              </div>


              <section className="panel full-panel">

                <div className="panel-header">

                  <div>
                    <h2>Recent Inventory</h2>
                    <p>Current stock batches</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage("Inventory")}
                  >
                    View All
                  </button>
                </div>

                <div className="table-wrapper">

                  <table>

                    <thead>

                      <tr>
                        <th>Product</th>
                        <th>Batch</th>
                        <th>Received</th>
                        <th>Remaining</th>
                        <th>Unit Price</th>
                        <th>Expiry Date</th>
                      </tr>

                    </thead>

                    <tbody>

                      {stock.slice(0, 5).map(batch => (

                        <tr key={batch.batchId}>

                          <td>
                            <strong>
                              {batch.productName}
                            </strong>
                          </td>

                          <td>
                            #{batch.batchId}
                          </td>

                          <td>
                            {batch.quantityReceived}
                          </td>

                          <td>
                            {batch.quantityRemaining}
                          </td>

                          <td>
                            ₹{batch.unitPrice}
                          </td>

                          <td>
                            {batch.expiryDate}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </section>

            </>

          )}


          {/* PRODUCTS PAGE */}

          {activePage === "Products" && (

            <>

              <div className="page-heading">

                <div>
                  <h1>Products</h1>
                  <p>Manage your shop products.</p>
                </div>

              </div>


              <section className="form-panel">

                <h2>Add Product</h2>

                <div className="form-grid">

                  <input
                    type="text"
                    placeholder="Product Name"
                    value={productName}
                    onChange={(event) =>
                      setProductName(event.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(event) =>
                      setCategory(event.target.value)
                    }
                  />

                  <button
                    className="primary-button"
                    onClick={addProduct}
                  >
                    <Plus size={18} />
                    Add Product
                  </button>

                </div>

              </section>


              <section className="panel full-panel">

                <div className="panel-header">

                  <div>
                    <h2>Product List</h2>
                    <p>{products.length} products</p>
                  </div>

                </div>


                <div className="table-wrapper">
  <table>
    <thead>
      <tr>
        <th>ID</th>
        <th>Product</th>
        <th>Category</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {products.map(product => (
        <tr key={product.productId}>
          <td>#{product.productId}</td>

          <td>
            <strong>{product.productName}</strong>
          </td>

          <td>{product.category}</td>

          <td>
            <button
              className="delete-button"
              onClick={() => deleteProduct(product)}
            >
              <Trash2 size={16} />
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

              </section>

            </>

          )}


          {/* INVENTORY PAGE */}

          {activePage === "Inventory" && (

            <>

              <div className="page-heading">

                <div>
                  <h1>Inventory</h1>
                  <p>Manage stock and expiry dates.</p>
                </div>

              </div>


              <section className="form-panel">

                <h2>Add Stock</h2>

                <div className="form-grid">

                  <select
                    value={selectedProduct}
                    onChange={(event) =>
                      setSelectedProduct(event.target.value)
                    }
                  >

                    <option value="">
                      Select Product
                    </option>

                    {products.map(product => (

                      <option
                        key={product.productId}
                        value={product.productId}
                      >
                        {product.productName}
                      </option>

                    ))}

                  </select>


                  <input
                    type="number"
                    placeholder="Quantity Received"
                    value={quantityReceived}
                    onChange={(event) =>
                      setQuantityReceived(event.target.value)
                    }
                  />


                  <input
                    type="number"
                    placeholder="Unit Price"
                    value={unitPrice}
                    onChange={(event) =>
                      setUnitPrice(event.target.value)
                    }
                  />


                  <div>

                    <label>Purchase Date</label>

                    <input
                      type="date"
                      value={purchaseDate}
                      onChange={(event) =>
                        setPurchaseDate(event.target.value)
                      }
                    />

                  </div>


                  <div className="expiry-section">

  <label>Expiry Method</label>

  <div className="expiry-options">

    <label>
      <input
        type="radio"
        value="date"
        checked={expiryMethod === "date"}
        onChange={(event) =>
          setExpiryMethod(event.target.value)
        }
      />
      Direct Expiry Date
    </label>


    <label>
      <input
        type="radio"
        value="shelfLife"
        checked={expiryMethod === "shelfLife"}
        onChange={(event) =>
          setExpiryMethod(event.target.value)
        }
      />
      Shelf Life
    </label>

  </div>


  {expiryMethod === "date" ? (

    <input
      type="date"
      value={expiryDate}
      onChange={(event) =>
        setExpiryDate(event.target.value)
      }
    />

  ) : (

    <div>

  <div className="shelf-life-input">

    <input
      type="number"
      placeholder="Shelf Life"
      value={shelfLife}
      onChange={(event) =>
        setShelfLife(event.target.value)
      }
    />

    <span>days</span>

  </div>


  {purchaseDate !== "" && shelfLife !== "" && (

    <p className="calculated-expiry">

      Calculated Expiry Date:{" "}

      {(() => {

        const date = new Date(purchaseDate);

        date.setDate(
          date.getDate() + Number(shelfLife)
        );

        return date.toISOString().split("T")[0];

      })()}

    </p>

  )}

</div>

  )}

</div>


                  <button
                    className="primary-button"
                    onClick={addStock}
                  >
                    <Plus size={18} />
                    Add Stock
                  </button>

                </div>

              </section>


              <section className="panel full-panel">

                <div className="panel-header">

                  <div>
                    <h2>Inventory</h2>
                    <p>All stock batches</p>
                  </div>

                </div>


                <div className="table-wrapper">

                  <table>

                    <thead>

                      <tr>
                        <th>Product</th>
                        <th>Batch</th>
                        <th>Received</th>
                        <th>Remaining</th>
                        <th>Price</th>
                        <th>Expiry</th>
                      </tr>

                    </thead>

                    <tbody>

                      {stock.map(batch => (

                        <tr key={batch.batchId}>

                          <td>
                            <strong>
                              {batch.productName}
                            </strong>
                          </td>

                          <td>#{batch.batchId}</td>

                          <td>
                            {batch.quantityReceived}
                          </td>

                          <td>
                            {batch.quantityRemaining}
                          </td>

                          <td>
                            ₹{batch.unitPrice}
                          </td>

                          <td>
                            {batch.expiryDate}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </section>

            </>

          )}


          {/* SALES PAGE */}

          {activePage === "Sales" && (

            <>

              <div className="page-heading">

                <div>
                  <h1>Sales</h1>
                  <p>Track your product sales.</p>
                </div>

              </div>


              {/* RECORD SALE FORM */}

              <section className="form-panel">

                <h2>Record Sale</h2>

                <div className="form-grid">

                  <select
                    value={selectedBatch}
                    onChange={(event) =>
                      setSelectedBatch(event.target.value)
                    }
                  >

                    <option value="">
                      Select Batch
                    </option>

                    {stock.map(batch => (

                      <option
                        key={batch.batchId}
                        value={batch.batchId}
                      >
                        {batch.productName} - Batch #{batch.batchId}
                      </option>

                    ))}

                  </select>


                  <input
                    type="number"
                    placeholder="Quantity Sold"
                    value={quantitySold}
                    onChange={(event) =>
                      setQuantitySold(event.target.value)
                    }
                  />


                  <div>

                    <label>Sale Date</label>

                    <input
                      type="date"
                      value={saleDate}
                      onChange={(event) =>
                        setSaleDate(event.target.value)
                      }
                    />

                  </div>


                  <button
                    className="primary-button"
                    onClick={addSale}
                  >
                    <ShoppingCart size={18} />
                    Record Sale
                  </button>

                </div>

              </section>


              {/* SALES RECORDS */}

              <section className="panel full-panel">

                <div className="panel-header">

                  <div>
                    <h2>Sales Records</h2>
                    <p>Recorded sales transactions</p>
                  </div>

                </div>


                <div className="table-wrapper">

                  <table>

                    <thead>

                      <tr>
                        <th>Sale ID</th>
                        <th>Batch ID</th>
                        <th>Quantity Sold</th>
                        <th>Sale Date</th>
                      </tr>

                    </thead>


                    <tbody>

                      {sales.map(sale => (

                        <tr key={sale.saleId}>

                          <td>#{sale.saleId}</td>

                          <td>#{sale.batchId}</td>

                          <td>
                            {sale.quantitySold}
                          </td>

                          <td>
                            {sale.saleDate}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </section>

            </>

          )}


          {/* WASTE PAGE */}

          {activePage === "Waste" && (

            <>

              <div className="page-heading">

                <div>
                  <h1>Waste Records</h1>
                  <p>Monitor food waste and financial loss.</p>
                </div>

              </div>

              <section className="form-panel">

  <h2>Record Waste</h2>

  <div className="form-grid">

    <select
      value={wasteBatch}
      onChange={(event) =>
        setWasteBatch(event.target.value)
      }
    >

      <option value="">
        Select Batch
      </option>

      {stock.map(batch => (

        <option
          key={batch.batchId}
          value={batch.batchId}
        >
          {batch.productName} - Batch #{batch.batchId}
        </option>

      ))}

    </select>


    <input
      type="number"
      placeholder="Quantity Wasted"
      value={quantityWasted}
      onChange={(event) =>
        setQuantityWasted(event.target.value)
      }
    />


    <select
      value={wasteReason}
      onChange={(event) =>
        setWasteReason(event.target.value)
      }
    >

      <option value="">
        Select Reason
      </option>

      <option value="Expired">
        Expired
      </option>

      <option value="Damaged">
        Damaged
      </option>

      <option value="Spoiled">
        Spoiled
      </option>

      <option value="Unsold">
        Unsold
      </option>

    </select>


    <div>

      <label>Waste Date</label>

      <input
        type="date"
        value={wasteDate}
        onChange={(event) =>
          setWasteDate(event.target.value)
        }
      />

    </div>


    <input
      type="number"
      placeholder="Wasted Amount"
      value={wastedAmount}
      onChange={(event) =>
        setWastedAmount(event.target.value)
      }
    />


    <button
      className="primary-button"
      onClick={addWaste}
    >
      <Trash2 size={18} />
      Record Waste
    </button>

  </div>

</section>


              <section className="panel full-panel">

                <div className="panel-header">

                  <div>
                    <h2>Waste Records</h2>
                    <p>All recorded waste</p>
                  </div>

                </div>


                <div className="table-wrapper">

                  <table>

                    <thead>

                      <tr>
                        <th>Waste ID</th>
                        <th>Batch ID</th>
                        <th>Quantity</th>
                        <th>Reason</th>
                        <th>Date</th>
                        <th>Amount</th>
                      </tr>

                    </thead>


                    <tbody>

                      {waste.map(record => (

                        <tr key={record.wasteId}>

                          <td>#{record.wasteId}</td>

                          <td>#{record.batchId}</td>

                          <td>
                            {record.quantityWasted}
                          </td>

                          <td>
                            {record.reason}
                          </td>

                          <td>
                            {record.wasteDate}
                          </td>

                          <td>
                            ₹{record.wastedAmount}
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </section>

            </>

          )}


          {/* ANALYTICS PAGE */}

          {activePage === "Analytics" && (

            <>

              <div className="page-heading">

                <div>
                  <h1>Analytics</h1>
                  <p>Understand your food waste patterns.</p>
                </div>

              </div>


              <div className="stats">

                <div className="stat-card">

                  <div className="stat-icon waste-icon">
                    <Trash2 size={22} />
                  </div>

                  <div>
                    <span>Total Waste</span>

                    <h2>
                      {dashboard.totalWastedQuantity}
                    </h2>

                  </div>

                </div>


                <div className="stat-card">

                  <div className="stat-icon loss-icon">
                    ₹
                  </div>

                  <div>
                    <span>Total Loss</span>

                    <h2>
                      ₹{dashboard.totalWastedAmount}
                    </h2>

                  </div>

                </div>

              </div>


              <section className="panel">

                <div className="panel-header">

                  <div>
                    <h2>Waste by Reason</h2>
                    <p>Quantity wasted for each reason</p>
                  </div>

                </div>


                <div className="analytics-list">

                  {dashboard.wasteByReason.map(
                    (item, index) => (

                      <div
                        className="analytics-item"
                        key={index}
                      >

                        <div className="analytics-label">
                          {item.reason}
                        </div>

                        <div className="analytics-bar">

                          <div
                            className="analytics-fill"
                            style={{
                              width: `${
                                dashboard.totalWastedQuantity > 0
                                  ? (item.total_quantity /
                                      dashboard.totalWastedQuantity) *
                                    100
                                  : 0
                              }%`
                            }}
                          ></div>

                        </div>

                        <strong>
                          {item.total_quantity}
                        </strong>

                      </div>

                    )
                  )}

                </div>

              </section>

            </>

          )}

        </div>

      </main>

    </div>
  );
}
export default App;