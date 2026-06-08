import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { Pencil, Save, X } from "lucide-react";

export default function CompanyDetails() {
  const { id } = useParams();
  const [isEditing, setIsEditing] =
  useState(false);
const [company, setCompany] = useState({
  name: "",
  sigle: "",
  type: "",
  enseigne: "",

fax: "",

negativeCertificateDate: "",

  capital: "",

  address: "",
  city: "",

  activity: [],

  ice: "",
  rc: "",
  rcCity: "",
  tribunal: "",

  ifNumber: "",
  tpNumber: "",

  phone: "",
  email: "",

  bank: "",

  duration: 99,

  associates: [],

  manager: {
    fullName: "",
    cin: "",
    role: "",

    address: "",

    personalAddress: "",

    birthDate: "",

    birthPlace: "",

    nationality: "",
  },

  domiciliation: {
    companyName: "",
    address: "",

    representativeName: "",
    representativeCin: "",

    representativeAddress: "",

    representativeRole: "",

    representativeBirthDate: "",

    durationMonths: 12,

    startDate: "",
    endDate: "",

    contractDate: "",

    signatureCity: "",

    price: "",
  },
});
 

  useEffect(() => {
    loadCompany();
  }, []);

const totalShares = company?.associates?.reduce(
  (sum, a) => sum + Number(a.shares || 0),
  0
) || 0;

const [error, setError] = useState("");

const handleChange = (e) => {
  setCompany({
    ...company,
    [e.target.name]: e.target.value,
  });
};


  const addAssociate = () => {
  setCompany({
    ...company,
    associates: [
      ...company.associates,
      { fullName: "", cin: "", shares: "" }
    ]
  });
};

const removeAssociate = (index) => {
  setCompany({
    ...company,
    associates: company.associates.filter((_, i) => i !== index)
  });
};

const handleAssociateChange = (i, e) => {
  const updated = [...company.associates];
  updated[i][e.target.name] = e.target.value;

  setCompany({
    ...company,
    associates: updated
  });
};

  const loadCompany = async () => {
    const res = await API.get(`/companies/${id}`);
    
    setCompany(res.data);
  };

const handleManagerChange = (
  e
) => {
  setCompany({
    ...company,

    manager: {
      ...company.manager,

      [e.target.name]:
        e.target.value,
    },
  });
};
const handleDomiciliationChange = (
  e
) => {
  setCompany({
    ...company,

    domiciliation: {
      ...company.domiciliation,

      [e.target.name]:
        e.target.value,
    },
  });
};

const handleSave = async () => {
  const total = company.associates.reduce(
    (sum, a) => sum + Number(a.shares || 0),
    0
  );

  // 🔴 validation 1: shares vs capital
  if (total !== Number(company.capital)) {
    setError(
      `Total shares (${total}) must equal capital (${company.capital})`
    );
    return;
  }

  // 🔴 validation 2: bank obligatoire
  if (Number(company.capital) > 100000 && !company.bank) {
    setError("Bank is required when capital > 100000");
    return;
  }

  try {
     await API.put(
      `/companies/${id}`,
      company
    );

    setError("");
    setIsEditing(false);

    alert("Saved ✔");
  } catch (err) {
    alert(err.response?.data?.message || "Error saving ❌");
  }
};

const handleGenerate = async () => {
  try {

    // ========================================
    // SAVE COMPANY FIRST
    // ========================================
    await API.put(
      `/companies/${company._id}`,
      company
    );

    // ========================================
    // GENERATE ZIP
    // ========================================
    const response =
      await API.post(
        "/documents/generate",
        {
          companyId: company._id,
        },
        {
          responseType: "blob",
        }
      );

    // ========================================
    // DOWNLOAD ZIP
    // ========================================
    const url =
      window.URL.createObjectURL(
        new Blob([response.data])
      );

    const link =
      document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      `${company.name}.zip`
    );

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.URL.revokeObjectURL(
      url
    );

  } catch (err) {

    console.log(err);

    alert(
      "ZIP generation failed ❌"
    );
  }
};

  if (!company) return <p>Loading...</p>;


 const inputClass = `
w-full
border
rounded-xl
px-4
py-3
outline-none
transition
mt-4
${
  !isEditing
    ? "bg-gray-100 text-gray-500 cursor-not-allowed"
    : "bg-white focus:ring-2 focus:ring-blue-500"
}
`;
  return (
    <div className="p-6 max-w-4xl mx-auto">

      {/* HEADER */}
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">{company.name}</h1>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Pencil size={16}/> Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button onClick={handleSave} className="btn-success flex gap-2">
              <Save size={16}/> Save
            </button>
            <button onClick={() => setIsEditing(false)} className="btn-secondary flex gap-2">
              <X size={16}/> Cancel
            </button>
          </div>
        )}
      </div>

      {/* COMPANY INFO */}
      <div className="card">
        <h2 className="title">Company Info</h2>

        <input className={inputClass} disabled={!isEditing}
          value={company.name}
          readOnly={!isEditing}
          onChange={(e)=>setCompany({...company, name:e.target.value})}
        />

        <input
  name="capital"
  value={company.capital || ""}
  readOnly={!isEditing}
  onChange={handleChange}
  className={`${inputClass} ${
  error ? "border-red-500" : ""
}`}
/>

{(Number(company.capital) > 100000 || company.bank) && (
  <input
    className={inputClass}
    disabled={!isEditing}
    readOnly={!isEditing}
    placeholder="Bank Name"
    value={company.bank || ""}
    onChange={(e) =>
      setCompany({ ...company, bank: e.target.value })
    }
  />
)}

        <input className={inputClass} disabled={!isEditing}
          value={company.address}
          readOnly={!isEditing}
          onChange={(e)=>setCompany({...company, address:e.target.value})}
        />

      <input
  className={inputClass}
  disabled={!isEditing}
  value={
    company.enseigne || ""
  }
  readOnly={!isEditing}
  onChange={(e)=>
    setCompany({
      ...company,
      enseigne:
        e.target.value
    })
  }
/>



      </div>

      {/* ASSOCIATES */}
      <div className="card mt-4">
  <h2 className="title flex justify-between items-center">
    Associates
    {isEditing && (
      <button
        onClick={addAssociate}
        className="text-blue-600 text-sm hover:underline"
      >
        + Add
      </button>
    )}
  </h2>

  {company.associates.map((a, i) => (
    <div key={i} className="grid grid-cols-4 gap-2 mb-2 items-center">

      <input
        name="fullName"
       className={inputClass}
        disabled={!isEditing}
        readOnly={!isEditing}
        value={a.fullName || ""}
        onChange={(e) => handleAssociateChange(i, e)}
      />

      <input
        name="cin"
        className={inputClass}
        disabled={!isEditing}
        readOnly={!isEditing}
        value={a.cin || ""}
        onChange={(e) => handleAssociateChange(i, e)}
      />

      <input
        name="shares"
        className={`${inputClass} ${
  error ? "border-red-500" : ""
}`}
        disabled={!isEditing}
        readOnly={!isEditing}
        value={a.shares || ""}
        onChange={(e) => handleAssociateChange(i, e)}
      />
     




      {/* DELETE */}
      {isEditing && (
        <button
  onClick={() => removeAssociate(i)}
  className="flex items-center justify-center w-6 h-6 rounded-full 
             bg-red-100 text-red-600 hover:bg-red-200 hover:scale-110 
             transition"
>
  <X size={12} />
</button>
      )}
    </div>
  ))}

<p className="mt-2">
  Total: <strong>{totalShares}</strong>
</p>


{error && (
  <p className="text-red-500 mt-2 text-sm">
    {error}
  </p>
)}

</div>

      {/* MANAGER */}
      <div className="card mt-4">
        <h2 className="title">Manager</h2>

        <input className={inputClass} disabled={!isEditing} value={company.manager?.fullName || ""} readOnly={!isEditing}/>
        <input className={inputClass} disabled={!isEditing} value={company.manager?.cin || ""} readOnly={!isEditing}/>
        <input
  type="text"
  name="birthPlace"
  value={
    company.manager
      ?.birthPlace || ""
  }
  onChange={
    handleManagerChange
  }
 className={inputClass}
/>

<input
  type="text"
  name="nationality"
  readOnly={!isEditing}
  value={
    company.manager
      ?.nationality || ""
  }
  onChange={
    handleManagerChange
  }
  placeholder="Nationality"
  className={inputClass}
/>

<input
  type="text"
  name="personalAddress"
  readOnly={!isEditing}
  value={
    company.manager
      ?.personalAddress || ""
  }
  onChange={
    handleManagerChange
  }
  placeholder="Personal Address"
  className={inputClass}
/>
      </div>

<div className="bg-white rounded-2xl p-5 shadow-sm border mt-6">

  <h2 className="text-xl font-semibold mb-4">
    Domiciliation
  </h2>

  <div className="grid md:grid-cols-2 gap-4">

    <input
      type="text"
      name="companyName"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.companyName || ""
      }
      onChange={
        handleDomiciliationChange
      }
      placeholder="Company Name"
     className={inputClass}
    />

    <input
      type="text"
      name="address"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.address || ""
      }
      onChange={
        handleDomiciliationChange
      }
      placeholder="Address"
      className={inputClass}
    />

    <input
      type="text"
      name="representativeName"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.representativeName || ""
      }
      onChange={
        handleDomiciliationChange
      }
      placeholder="Representative Name"
      className={inputClass}
    />

    <input
      type="text"
      name="representativeCin"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.representativeCin || ""
      }
      onChange={
        handleDomiciliationChange
      }
      placeholder="Representative CIN"
     className={inputClass}
    />

    <input
      type="number"
      name="durationMonths"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.durationMonths || ""
      }
      onChange={
        handleDomiciliationChange
      }
      placeholder="Duration"
      className={inputClass}
    />

    <input
      type="number"
      name="price"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.price || ""
      }
      onChange={
        handleDomiciliationChange
      }
      className={inputClass}
    />

    <input
      type="date"
      name="startDate"
      readOnly={!isEditing}
      value={
        company.domiciliation
          ?.startDate || ""
      }
      onChange={
        handleDomiciliationChange
      }
      className={inputClass}
    />

    <input
      type="date"
      name="endDate"
      readOnly={!isEditing}
      
      value={
        company.domiciliation
          ?.endDate || ""
      }
      onChange={
        handleDomiciliationChange
      }
     className={inputClass}
    />

  </div>

</div>



      {/* PDF */}
      <div className="flex justify-end mt-6">
        <button
          onClick={handleGenerate}
          className="btn-primary"
        >
          Generate PDF
        </button>
      </div>

      

    </div>
  );
}