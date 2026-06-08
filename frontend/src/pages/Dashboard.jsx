import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Plus, FileText, Building2 } from "lucide-react";

function Dashboard() {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);



const [loading, setLoading] = useState(true);

useEffect(() => {
  API.get("/companies")
    .then((res) => {
      console.log("COMPANIES:", res.data);
      setCompanies(res.data);
    })
    .catch((err) => {
      console.error("Companies error:", err);
    });

 

}, []);

  const handleView = (id) => {
    navigate(`/company/${id}`);
  };

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const confirmDelete = async () => {
    try {
      await API.delete(`/companies/${selectedId}`);

      setCompanies((prev) =>
        prev.filter((c) => c._id !== selectedId)
      );

      setShowModal(false);
    } catch (err) {
      console.log(err);
    }
  };


const handleGenerateZip = async (
  companyId,
  companyName
) => {

  try {

    const response =
      await API.post(

        "/documents/generate",

        { companyId },

        {
          responseType: "blob",
        }

      );

    const url =
      window.URL.createObjectURL(
        response.data
      );

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `${companyName}.zip`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(
      url
    );

  } catch (err) {

    console.log(err);

  }

};


return (
  <div className="min-h-screen bg-gray-100 p-6">

    {/* HEADER */}
    <div className="flex justify-between items-center mb-6">

      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 text-sm mt-1">
          Manage your companies
        </p>
      </div>

      <button
        onClick={() =>
          navigate("/create-company")
        }
        className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-2xl hover:bg-blue-700 transition shadow-sm"
      >
        <Plus size={18} />

        Create Company
      </button>

    </div>

    {/* STATS */}
    <div className="bg-white rounded-2xl p-5 shadow-sm border mb-6">

      <div className="flex items-center gap-3">

        <div className="bg-blue-100 p-3 rounded-xl">
          <Building2 className="text-blue-600" />
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Total Companies
          </p>

          <h2 className="text-3xl font-bold">
            {companies.length}
          </h2>
        </div>

      </div>

    </div>

    {/* COMPANIES */}
    {companies.length === 0 ? (

      <div className="bg-white rounded-2xl p-10 text-center shadow-sm border">

        <h2 className="text-xl font-semibold mb-2">
          No companies yet
        </h2>

        <p className="text-gray-500 mb-5">
          Create your first company
          to generate documents.
        </p>

        <button
          onClick={() =>
            navigate("/create-company")
          }
          className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          Create Company
        </button>

      </div>

    ) : (

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

        {companies.map((c) => (

          <div
            key={c._id}
            className="bg-white rounded-2xl p-5 shadow-sm border hover:shadow-md transition"
          >

            {/* TOP */}
            <div className="flex items-start justify-between">

              <div>

                <h2 className="text-lg font-semibold">
                  {c.name}
                </h2>

                <p className="text-gray-500 text-sm">
                  {c.type}
                </p>

              </div>

              <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                {c.city}
              </span>

            </div>

            {/* INFO */}
            <div className="mt-5 space-y-2 text-sm">

              <p>
                <strong>
                  Capital:
                </strong>{" "}
                {c.capital} DHS
              </p>

              <p>
                <strong>
                  Created:
                </strong>{" "}
                {new Date(
                  c.createdAt
                ).toLocaleDateString()}
              </p>

            </div>

            {/* ACTIONS */}
            <div className="flex gap-2 mt-6">

              <button
                onClick={() =>
                  handleGenerateZip(
                    c._id,
                    c.name
                  )
                }
                className="flex-1 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
              >
                Download ZIP
              </button>

              <button
                onClick={() =>
                  handleView(c._id)
                }
                className="px-4 py-2 border rounded-xl hover:bg-gray-50 transition"
              >
                View
              </button>

              <button
                onClick={() =>
                  handleDeleteClick(c._id)
                }
                className="px-4 py-2 border border-red-200 text-red-600 rounded-xl hover:bg-red-50 transition"
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    )}

    {/* DELETE MODAL */}
    {showModal && (

      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

        <div className="bg-white rounded-2xl p-6 w-[350px] shadow-xl">

          <h2 className="text-lg font-semibold mb-3">
            Delete Company
          </h2>

          <p className="text-gray-600 text-sm mb-6">
            Are you sure you want
            to delete this company?
          </p>

          <div className="flex justify-end gap-3">

            <button
              onClick={() =>
                setShowModal(false)
              }
              className="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300 transition"
            >
              Cancel
            </button>

            <button
              onClick={confirmDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
            >
              Delete
            </button>

          </div>

        </div>

      </div>

    )}

  </div>
);
}

export default Dashboard;