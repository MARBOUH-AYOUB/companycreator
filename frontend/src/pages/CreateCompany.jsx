import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { X } from "lucide-react";
import API from "../services/api";
import Tesseract from "tesseract.js";
import { preprocessFirstName, preprocessLastName, preprocessCIN } from "../utils/preprocessImage";
import parseName from "../utils/parseName";
import parseCINOnly from "../utils/parseCINOnly";


function CreateCompany() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get("id");

  const [selectedFile, setSelectedFile] = useState(null);

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const [step, setStep] = useState(1);

const [form, setForm] = useState({

  // ========================================
  // COMPANY
  // ========================================

  type: "",

  isNewCompany: true,

  name: "",

  sigle: "",

  enseigne: "",

  address: "",

  city: "",

  phone: "",

  fax: "",

  email: "",

  tribunal: "",

  activity: [""],

  activityStartDate: "",

  duration: "99",

  capital: "",

  liberationRate: "100",

  bank: "",

  // ========================================
  // LEGAL / FISCAL
  // ========================================

  negativeCertificateDate: "",


  rc: "",

  rcCity: "",

  ice: "",

  ifNumber: "",

  tpNumber: "",

  // ========================================
  // ASSOCIATES
  // ========================================

  associates: [

    {

      fullName: "",

      cin: "",

      address: "",

      birthDate: "",

      birthPlace: "",

      nationality: "Marocaine",

      gender: "Monsieur",

      shares: "",

      contribution: "",

      file: null,

    },

  ],

  // ========================================
  // MANAGER
  // ========================================

  manager: {

    fullName: "",

    cin: "",

    address: "",

    personalAddress: "",

    birthDate: "",

    birthPlace: "",

    nationality: "Marocaine",

    mailForwardAddress: "",

    role: "Gérant",

  },

  // ========================================
  // GERANCE
  // ========================================

  managers: [],

  geranceDuration: "illimitée",

  signatureType: "conjointe",

  limitGerant: false,

  // ========================================
  // DOMICILIATION
  // ========================================

  domiciliation: {

    companyName: "",

    rc: "",

    patente: "",

    address: "",

    city: "Safi",

    price: "",

    paymentMethod: "Espèces",

    durationMonths: 12,

    startDate: "",

    endDate: "",

    contractDate: "",

    signatureCity: "Safi",

    representativeName: "",

    representativeCin: "",

    representativeAddress: "",

    representativeRole: "Gérant",

    representativeBirthDate: "",

  },

});

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      API.get(`/companies/${id}`).then((res) => {
        setForm(res.data);
      });
    }
  }, [id]);

  useEffect(() => {
  if (form.type === "SARLAU" && form.associates.length > 1) {
    setForm((prev) => ({
      ...prev,
      associates: [
        prev.associates[0] || {
          fullName: "",
          cin: "",
          shares: "",
        },
      ],
    }));
  }
}, [form.type]);

const validate = () => {
  let e = {};

 

  // STEP 1
  if (step === 1) {
  if (!form.type) {
    e.type = "Company type is required";
  }

 if (!form.duration) {
  e.duration =
    "Duration required";
}

  if (!form.address.trim()) {
    e.address = "Address is required";
  }

  if (!form.city.trim()) {
    e.city = "City is required";
  }

  if (
  !form.isNewCompany &&
  !form.ice
) {
  e.ice = "ICE required";
}

  if (!form.tribunal.trim()) {
    e.tribunal = "Tribunal is required";
  }

  if (!form.isNewCompany && !form.rc.trim()) {
    e.rc = "RC is required";
  }

  if (!form.isNewCompany && !form.rcCity.trim()) {
    e.rcCity = "RC city is required";
  }

  if (!form.phone.trim()) {
    e.phone = "Phone is required";
  }

  if (!form.email.trim()) {
    e.email = "Email is required";
  }

  if (
    form.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
  ) {
    e.email = "Invalid email";
  }

  if (!form.activityStartDate) {
    e.activityStartDate =
      "Activity start date required";
  }

  if (!form.activity.length) {
    e.activity = "Activity required";
  }

  form.activity.forEach((a, i) => {
    if (!a.trim()) {
      e[`activity_${i}`] =
        "Activity is required";
    }
  });

  if (!form.capital) {
    e.capital = "Capital is required";
  } else if (Number(form.capital) <= 0) {
    e.capital =
      "Capital must be greater than 0";
  }

  if (
    Number(form.capital) > 100000 &&
    !form.bank.trim()
  ) {
    e.bank = "Bank required";
  }
}

  // STEP 2
 if (step === 2) {
  form.associates.forEach((a, i) => {
    if (!a.fullName?.trim()) {
      e[`a_name_${i}`] = "Name required";
    }

    if (!a.cin?.trim()) {
      e[`a_cin_${i}`] = "CIN required";
    }

    if (!a.address?.trim()) {
      e[`a_address_${i}`] =
        "Address required";
    }

    if (!a.nationality?.trim()) {
      e[`a_nationality_${i}`] =
        "Nationality required";
    }

    if (!a.contribution) {
      e[`a_contribution_${i}`] =
        "Contribution required";
    }

    if (!a.shares) {
      e[`a_shares_${i}`] =
        "Shares required";
    }
  });

  // TOTAL CHECK
  const total = form.associates.reduce(
    (sum, a) => sum + Number(a.shares || 0),
    0
  );

  if (total !== Number(form.capital)) {
    e.total =
      "Total shares must equal capital";
  }
}

  // STEP 3
 if (step === 3) {
  if (!form.manager.fullName.trim()) {
    e.managerName =
      "Manager name required";
  }

  if (!form.manager.cin.trim()) {
    e.managerCin = "CIN required";
  }

  if (!form.manager.address.trim()) {
    e.managerAddress =
      "Address required";
  }

  if (!form.manager.birthDate) {
    e.managerBirthDate =
      "Birth date required";
  }

  if (
    !form.manager.personalAddress.trim()
  ) {
    e.managerPersonalAddress =
      "Personal address required";
  }
}

if (step === 4) {
  if (!form.domiciliation.companyName.trim()) {
    e.domiciliationCompany =
      "Company required";
  }

  if (!form.domiciliation.address.trim()) {
    e.domiciliationAddress =
      "Address required";
  }

  if (!form.domiciliation.startDate) {
    e.startDate =
      "Start date required";
  }

  if (!form.domiciliation.endDate) {
    e.endDate =
      "End date required";
  }

  if (!form.domiciliation.contractDate) {
    e.contractDate =
      "Contract date required";
  }

  if (!form.domiciliation.price) {
    e.price = "Price required";
  }

  if (
    Number(form.domiciliation.durationMonths) <= 0
  ) {
    e.duration =
      "Invalid duration";
  }

  if (
  !form.domiciliation
    .representativeName
    .trim()
) {
  e.representativeName =
    "Representative name required";
}

if (
  !form.domiciliation
    .representativeCin
    .trim()
) {
  e.representativeCin =
    "Representative CIN required";
}if (
  !form.domiciliation
    .representativeName
    .trim()
) {
  e.representativeName =
    "Representative name required";
}

if (
  !form.domiciliation
    .representativeCin
    .trim()
) {
  e.representativeCin =
    "Representative CIN required";
}
}

if (step === 5) {

  const e = {};

  if (
    !form.negativeCertificateDate
  ) {

    e.negativeCertificateDate =
      "Required";

  }



  setErrors(e);

  if (
    Object.keys(e).length > 0
  ) {
    return;
  }

}

setErrors(e);

setTimeout(() => {
  const firstError =
    document.querySelector(".border-red-500");

  if (firstError) {
    firstError.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }
}, 100);

return Object.keys(e).length === 0;
}


 
  const next = () => {
    if (!validate()) return;
    console.log(errors);
    setStep(step + 1);
  };

  const prev = () => setStep(step - 1);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAssociate = (i, e) => {
  const updated = [...form.associates];

  updated[i][e.target.name] =
    e.target.name === "shares"
      ? Number(e.target.value)
      : e.target.value;

  setForm({ ...form, associates: updated });
};

 const addAssociate = () => {
  if (form.type === "SARLAU") return;

  setForm({
    ...form,
    associates: [
      ...form.associates,
      {
        fullName: "",
        cin: "",
        address: "",
        shares: "",
        contribution: "",
        nationality: "Marocaine",
        file: null,
      },
    ],
  });
};

  const removeAssociate = (i) => {
    if (form.type === "SARLAU") return;
    const updated = [...form.associates];
    updated.splice(i, 1);

    setForm({
      ...form,
      associates: updated.length
        ? updated
        : [
    {
      fullName: "",
      cin: "",
      address: "",
      shares: "",
      contribution: "",
      nationality: "Marocaine",
      file: null,
    },
  ],
    });
  };

  const handleManager = (e) => {
    setForm({
      ...form,
      manager: { ...form.manager, [e.target.name]: e.target.value },
    });
  };

 const handleGenerate = async () => {
  const total = form.associates.reduce(
    (sum, a) => sum + Number(a.shares || 0),
    0
  );

  if (total !== Number(form.capital)) {
    alert("Total shares must equal capital");
    return;
  }

  try {
    // ✅ FIX هنا
   const cleanForm = {
  ...form,

  activity: form.activity.filter((a) => a),

  associates: form.associates.map((a) => ({
    fullName: a.fullName,
    cin: a.cin,
    address: a.address,
    nationality: a.nationality,
    contribution: Number(a.contribution),
    shares: Number(a.shares),
  })),
};

    console.log("FORM SENT:", cleanForm);

    const companyRes = await API.post("/companies", cleanForm);

    const companyId = companyRes.data?._id;

    const res = await API.post("/documents/generate", {
      companyId,
    });

    navigate("/dashboard");

  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

  const steps = [
  "Company",
  "Associates",
  "Manager",
  "Domiciliation",
  "Preview",
];

const splitCapital = () => {
  const count = form.associates.length;

  if (count === 0) return;

  const part = Math.floor(Number(form.capital) / count);

  const updated = form.associates.map(a => ({
    ...a,
    shares: part
  }));

  setForm({ ...form, associates: updated });
};

const getPercentage = (shares) => {
  if (!form.capital) return 0;
  return ((shares / form.capital) * 100).toFixed(2);
};
const total = form.associates.reduce(
  (sum, a) => sum + Number(a.shares || 0),
  0
);

const addActivity = () => {
  setForm({
    ...form,
    activity: [...form.activity, ""],
  });
};

const handleActivity = (i, value) => {
  const updated = [...form.activity];
  updated[i] = value;

  setForm({
    ...form,
    activity: updated,
  });
};


const cleanText = (text) => {
  return text
    .replace(/[^A-Z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const isValidCIN = (cin) => {
  return /^[A-Z]{1,2}[0-9]{4,}$/.test(cin);
};

const isValidName = (name) => {
  const parts = name.split(" ");
  return parts.length === 2;
};

const handleScanCIN = async (file, index) => {
  if (!file || !file.type.startsWith("image/")) {
    alert("Please upload an image (JPG/PNG)");
    return;
  }

  try {
    setLoading(true);

    // 🟢 preprocess prénom
    const firstImg = await preprocessFirstName(file);

    // 🔵 preprocess nom
    const lastImg = await preprocessLastName(file);

    // 🔴 preprocess CIN
    const cinImg = await preprocessCIN(file);

    // 🟢 OCR prénom
    const firstRes = await Tesseract.recognize(firstImg, "eng");

    // 🔵 OCR nom
    const lastRes = await Tesseract.recognize(lastImg, "eng");

    // 🔴 OCR CIN
    const cinRes = await Tesseract.recognize(cinImg, "eng");

    // 🧹 تنظيف النص
    const clean = (t) =>
      t
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "")
        .trim();

    const firstName = clean(firstRes.data.text);
    const lastName = clean(lastRes.data.text);

    let fullName = `${firstName} ${lastName}`.trim();

    let cin = parseCINOnly(cleanText(cinRes.data.text));

    console.log("FIRST:", firstName);
    console.log("LAST:", lastName);
    console.log("FULL:", fullName);
    console.log("CIN:", cin);

    // 🟡 VALIDATION
    if (!firstName || !lastName) {
      console.log("🔁 retry OCR full name...");

      const retry = await Tesseract.recognize(file, "eng");
      const retryName = parseName(cleanText(retry.data.text));

      if (retryName) fullName = retryName;
    }

    if (!cin || cin.length < 5) {
      console.log("🔁 retry OCR CIN...");

      const retry = await Tesseract.recognize(file, "eng");
      const retryCIN = parseCINOnly(retry.data.text);

      if (retryCIN) cin = retryCIN;
    }

    // 🔴 final check
    if (!fullName) {
      alert("❌ Name not detected, please retry");
    }

    if (!cin) {
      alert("❌ CIN not detected");
    }

    // ✅ fill form
    setForm((prev) => {
      const updated = [...prev.associates];

      updated[index] = {
        ...updated[index],
        fullName: fullName || "",
        cin: cin || "",
      };

      return { ...prev, associates: updated };
    });

  } catch (err) {
    console.error(err);
    alert("❌ OCR error");
  } finally {
    setLoading(false);
  }

  if (!file.type.startsWith("image/")) {
  alert("Please upload an image (JPG/PNG)");
  return;
}

const img = new Image();
img.src = URL.createObjectURL(file);

await new Promise((res) => {
  img.onload = res;
});

if (img.width < 800) {
  alert("⚠️ Image quality low, use better resolution");
  return;
}


  if (!file.type.startsWith("image/")) {
  alert("Please upload an image (JPG/PNG)");
  return;
}
};


 

return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
    <div className="w-full max-w-3xl">
      <div className="bg-white p-8 rounded-2xl shadow-md">

        <h1 className="text-2xl font-bold text-center mb-8">
          Create Company
        </h1>

      {/* PROGRESS BAR */}
<div className="
  flex
  justify-center
  items-center
  mb-10
  w-full
">

  <div className="
  w-full
  max-w-2xl
  mx-auto
  overflow-x-auto
  pl-5
">

    <div className="
      flex
      items-center
      justify-between
      min-w-[650px]
    ">

      {[1, 2, 3, 4, 5, 6].map((s) => (

        <div
          key={s}
          className="
            flex
            items-center
            flex-1
          "
        >

          {/* CIRCLE */}
          <div
            className={`
              w-10 h-10 rounded-full
              flex items-center justify-center
              text-sm font-bold
              transition-all duration-300

              ${
                step >= s
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-300 text-gray-600"
              }
            `}
          >
            {s}
          </div>

          {/* LINE */}
          {s !== 6 && (

            <div
              className={`
                flex-1
                h-1
                mx-2
                rounded-full
                transition-all duration-300

                ${
                  step > s
                    ? "bg-blue-600"
                    : "bg-gray-300"
                }
              `}
            ></div>

          )}

        </div>

      ))}

    </div>

  </div>

</div>

       {/* STEP 1 */}
{step === 1 && (
  <div className="card">

    <h2 className="title">
      Company Information
    </h2>

    {/* TYPE */}
    <div className="grid md:grid-cols-2 gap-4 mb-8">

      {["SARL", "SARLAU"].map((type) => (

        <label
          key={type}
          className={`
          border rounded-2xl p-5 cursor-pointer transition-all
          ${
            form.type === type
              ? "border-blue-600 bg-blue-50 shadow-sm"
              : "border-gray-200 hover:border-blue-300"
          }
        `}
        >
          <input
            type="radio"
            name="type"
            value={type}
            checked={form.type === type}
            onChange={handleChange}
            className="hidden"
          />

          <div className="flex items-center justify-between">

            <div>
              <p className="font-semibold text-lg">
                {type}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {type === "SARL"
                  ? "Multiple associates"
                  : "Single associate"}
              </p>
            </div>

            <div
              className={`
              w-5 h-5 rounded-full border-2
              ${
                form.type === type
                  ? "border-blue-600 bg-blue-600"
                  : "border-gray-300"
              }
            `}
            ></div>

          </div>

        </label>

      ))}

    </div>

    {errors.type && (
      <p className="error">
        {errors.type}
      </p>
    )}

    {/* STATUS */}
    <div className="mb-8">

      <label className="label">
        Company Status
      </label>

      <select
        value={form.isNewCompany}
        onChange={(e) =>
          setForm({
            ...form,
            isNewCompany:
              e.target.value === "true",
          })
        }
        className="input"
      >
        <option value="true">
          New Company
        </option>

        <option value="false">
          Existing Company
        </option>
      </select>

    </div>

    {/* GRID */}
    <div className="form-grid">

      {/* NAME */}
      <div>
        <label className="label">
    Durée (années)
  </label>

  <input
    type="number"
    name="duration"
    value={form.duration}
    onChange={handleChange}
    className="input"
    placeholder="99"
  />

        {errors.duration && (
          <p className="error">
            {errors.duration}
          </p>
        )}
      </div>

      {/* CITY */}
      <div>
        <label className="label">
          City
        </label>

        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          className={`input ${
            errors.city
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.city && (
          <p className="error">
            {errors.city}
          </p>
        )}
      </div>

      {/* ADDRESS */}
      <div className="md:col-span-2">
        <label className="label">
          Company Address
        </label>

        <input
          name="address"
          placeholder="Company Address"
          value={form.address}
          onChange={handleChange}
          className={`input ${
            errors.address
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.address && (
          <p className="error">
            {errors.address}
          </p>
        )}
      </div>

      {/* PHONE */}
      <div>
        <label className="label">
          Phone
        </label>

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className={`input ${
            errors.phone
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.phone && (
          <p className="error">
            {errors.phone}
          </p>
        )}
      </div>

      {/* EMAIL */}
      <div>
        <label className="label">
          Email
        </label>

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={`input ${
            errors.email
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.email && (
          <p className="error">
            {errors.email}
          </p>
        )}
      </div>

      {/* TRIBUNAL */}
      <div>
        <label className="label">
          Tribunal
        </label>

        <input
          name="tribunal"
          placeholder="Tribunal"
          value={form.tribunal}
          onChange={handleChange}
          className={`input ${
            errors.tribunal
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.tribunal && (
          <p className="error">
            {errors.tribunal}
          </p>
        )}
      </div>

      {/* START DATE */}
      <div>
        <label className="label">
          Activity Start Date
        </label>

        <input
          type="date"
          name="activityStartDate"
          value={form.activityStartDate}
          onChange={handleChange}
          className={`input input-sm ${
            errors.activityStartDate
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.activityStartDate && (
          <p className="error">
            {errors.activityStartDate}
          </p>
        )}
      </div>

      {/* CAPITAL */}
      <div>
        <label className="label">
          Capital
        </label>

        <input
          name="capital"
          placeholder="Capital"
          value={form.capital}
          onChange={handleChange}
          className={`input ${
            errors.capital
              ? "border-red-500"
              : ""
          }`}
        />

        {errors.capital && (
          <p className="error">
            {errors.capital}
          </p>
        )}
      </div>

      {/* BANK */}
      {Number(form.capital) > 100000 && (
        <div>
          <label className="label">
            Bank
          </label>

          <input
            name="bank"
            placeholder="Bank"
            value={form.bank}
            onChange={handleChange}
            className={`input ${
              errors.bank
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.bank && (
            <p className="error">
              {errors.bank}
            </p>
          )}
        </div>
      )}

      {/* EXISTING COMPANY */}
      {!form.isNewCompany && (
        <>
          <div>
            <label className="label">
              ICE
            </label>

            <input
              name="ice"
              placeholder="ICE"
              value={form.ice}
              onChange={handleChange}
              className={`input ${
                errors.ice
                  ? "border-red-500"
                  : ""
              }`}
            />

            {errors.ice && (
              <p className="error">
                {errors.ice}
              </p>
            )}
          </div>

          <div>
            <label className="label">
              RC
            </label>

            <input
              name="rc"
              placeholder="RC"
              value={form.rc}
              onChange={handleChange}
              className={`input ${
                errors.rc
                  ? "border-red-500"
                  : ""
              }`}
            />

            {errors.rc && (
              <p className="error">
                {errors.rc}
              </p>
            )}
          </div>

          <div>
            <label className="label">
              RC City
            </label>

            <input
              name="rcCity"
              placeholder="RC City"
              value={form.rcCity}
              onChange={handleChange}
              className={`input ${
                errors.rcCity
                  ? "border-red-500"
                  : ""
              }`}
            />

            {errors.rcCity && (
              <p className="error">
                {errors.rcCity}
              </p>
            )}
          </div>

          <div>
            <label className="label">
              IF
            </label>

            <input
              name="ifNumber"
              placeholder="IF"
              value={form.ifNumber}
              onChange={handleChange}
              className={`input ${
                errors.ifNumber
                  ? "border-red-500"
                  : ""
              }`}
            />
          </div>

          <div>
            <label className="label">
              TP Number
            </label>

            <input
              name="tpNumber"
              placeholder="TP Number"
              value={form.tpNumber}
              onChange={handleChange}
              className={`input ${
                errors.tpNumber
                  ? "border-red-500"
                  : ""
              }`}
            />
          </div>
        </>
      )}

    </div>

    {/* ACTIVITIES */}
    <div className="mt-8">

      <div className="flex items-center justify-between mb-4">

        <h3 className="font-semibold text-lg">
          Activities
        </h3>

        <button
          type="button"
          onClick={addActivity}
          className="btn-secondary"
        >
          + Add
        </button>

      </div>

      {form.activity.map((a, i) => (

        <div
          key={i}
          className="flex gap-3 mb-3"
        >

          <input
            value={a}
            onChange={(e) =>
              handleActivity(
                i,
                e.target.value
              )
            }
            placeholder={`Activity ${
              i + 1
            }`}
            className="input"
          />

          {form.activity.length >
            1 && (
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  activity:
                    form.activity.filter(
                      (_, idx) =>
                        idx !== i
                    ),
                })
              }
              className="w-12 h-12 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition flex items-center justify-center"
            >
              <X size={18} />
            </button>
          )}

        </div>

      ))}

    </div>

  </div>
)}

        {/* STEP 2 */}
{step === 2 && (
  <div className="card">

    {/* HEADER */}
    <div className="flex items-center justify-center mb-8">

      <div>
        <h2 className="title mb-1">
          Associates
        </h2>

        <p className="text-gray-500 text-sm">
          Add associates information
        </p>
      </div>

      {form.type !== "SARLAU" && (
        <button
          type="button"
          onClick={addAssociate}
          className="btn-primary"
        >
          + Add Associate
        </button>
      )}

    </div>

    {/* ASSOCIATES */}
    <div className="space-y-6">

      {form.associates.map((a, i) => (

        <div
          key={i}
          className="bg-gray-50 border border-gray-200 rounded-3xl p-6 relative shadow-sm"
        >

          {/* REMOVE */}
          {form.type !== "SARLAU" && (
            <button
              type="button"
              onClick={() =>
                removeAssociate(i)
              }
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition flex items-center justify-center"
            >
              <X size={18} />
            </button>
          )}

          {/* TITLE */}
          <div className="flex items-cente gap-7 mb-6">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
                {i + 1}
              </div>

              <div>
                <h3 className="font-semibold text-lg">
                  Associate {i + 1}
                </h3>

                <p className="text-sm text-gray-500">
                  Associate information
                </p>
              </div>

            </div>

            {/* OCR SWITCH */}
            <label className="flex items-center gap-2 cursor-pointer">

              <input
                type="checkbox"
                checked={
                  a.enableScan || false
                }
                onChange={(e) => {

                  const updated = [
                    ...form.associates,
                  ];

                  updated[i].enableScan =
                    e.target.checked;

                  setForm({
                    ...form,
                    associates: updated,
                  });
                }}
                className="w-5 h-5"
              />

              <span className="text-sm font-medium text-gray-700">
                CIN Scan
              </span>

            </label>

          </div>

          {/* OCR ZONE */}
          {a.enableScan && (

            <div className="bg-white border border-dashed border-blue-300 rounded-3xl p-5 mb-6">

              <div className="grid md:grid-cols-2 gap-6 items-center">

                {/* PREVIEW */}
                <div>

                  <div className="w-full h-48 rounded-2xl overflow-hidden border bg-gray-100 flex items-center justify-center">

                    {a.file ? (

                      <img
                        src={URL.createObjectURL(a.file)}
                        alt="cin"
                        className="w-full h-full object-cover"
                      />

                    ) : (

                      <div className="text-center">

                        <div className="text-5xl mb-2">
                          🪪
                        </div>

                        <p className="text-gray-400 text-sm">
                          CIN Preview
                        </p>

                      </div>

                    )}

                  </div>

                </div>

                {/* ACTIONS */}
                <div>

                  <label className="label">
                    Upload CIN
                  </label>

                  <label className="block">

  <input
    type="file"
    accept="image/*"
    className="hidden"
    onChange={(e) => {

      const file =
        e.target.files[0];

      const updated = [
        ...form.associates,
      ];

      updated[i].file = file;

      setForm({
        ...form,
        associates: updated,
      });
    }}
  />

  <div className="
    w-full
    border-2
    border-dashed
    border-blue-300
    rounded-2xl
    p-6
    bg-blue-50
    hover:bg-blue-100
    transition
    cursor-pointer
    text-center
  ">

    <div className="text-4xl mb-2">
      📄
    </div>

    <p className="font-medium text-gray-700">
      Upload CIN Image
    </p>

    <p className="text-sm text-gray-500 mt-1">
      PNG, JPG or JPEG
    </p>

    {a.file && (
      <div className="
        mt-4
        inline-flex
        items-center
        gap-2
        bg-green-100
        text-green-700
        px-3
        py-2
        rounded-xl
        text-sm
      ">
        ✔ {a.file.name}
      </div>
    )}

  </div>

</label>

                  <button
                    type="button"
                    disabled={
                      !a.file || loading
                    }
                    onClick={async () => {

                      alert(
                        "🪪 ID Card Detected"
                      );

                      await handleScanCIN(
                        a.file,
                        i
                      );
                    }}
                    className={`
                    w-full h-12 rounded-xl text-white font-medium transition-all relative overflow-hidden
                    ${
                      loading
                        ? "bg-blue-400"
                        : "bg-blue-600 hover:bg-blue-700"
                    }
                  `}
                  >

                    {loading && (
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    )}

                    <span className="relative z-10">

                      {loading
                        ? "Scanning CIN..."
                        : "Start CIN Scan"}

                    </span>

                  </button>

                  {/* FAKE SCAN */}
                  {loading && (

                    <div className="mt-5">

                      <div className="relative h-2 rounded-full bg-gray-200 overflow-hidden">

                        <div className="absolute top-0 left-0 h-full w-1/2 bg-blue-600 animate-pulse rounded-full"></div>

                      </div>

                      <p className="text-sm text-blue-600 mt-2 animate-pulse">
                        Extracting CIN data...
                      </p>

                    </div>

                  )}

                </div>

              </div>

            </div>

          )}

          {/* FORM */}
          <div className="form-grid">

            {/* FULL NAME */}
            <div>
              <label className="label">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={a.fullName}
                placeholder="Full Name"
                onChange={(e) =>
                  handleAssociate(i, e)
                }
                className={`input ${
                  errors[`a_name_${i}`]
                    ? "border-red-500"
                    : ""
                }`}
              />

              {errors[`a_name_${i}`] && (
                <p className="error">
                  {
                    errors[
                      `a_name_${i}`
                    ]
                  }
                </p>
              )}
            </div>

            {/* CIN */}
            <div>
              <label className="label">
                CIN
              </label>

              <input
                type="text"
                name="cin"
                value={a.cin}
                placeholder="CIN"
                onChange={(e) =>
                  handleAssociate(i, e)
                }
                className={`input ${
                  errors[`a_cin_${i}`]
                    ? "border-red-500"
                    : ""
                }`}
              />

              {errors[`a_cin_${i}`] && (
                <p className="error">
                  {
                    errors[
                      `a_cin_${i}`
                    ]
                  }
                </p>
              )}
            </div>

            {/* ADDRESS */}
            <div className="md:col-span-2">
              <label className="label">
                Address
              </label>

              <input
                type="text"
                name="address"
                value={a.address}
                placeholder="Address"
                onChange={(e) =>
                  handleAssociate(i, e)
                }
                className={`input ${
                  errors[
                    `a_address_${i}`
                  ]
                    ? "border-red-500"
                    : ""
                }`}
              />
            </div>

            {/* SHARES */}
            <div>
              <label className="label">
                Shares
              </label>

              <input
                type="number"
                name="shares"
                value={a.shares}
                placeholder="Shares"
                onChange={(e) =>
                  handleAssociate(i, e)
                }
                className={`input ${
                  errors[
                    `a_shares_${i}`
                  ]
                    ? "border-red-500"
                    : ""
                }`}
              />
            </div>

            {/* CONTRIBUTION */}
            <div>
              <label className="label">
                Contribution
              </label>

              <input
                type="number"
                name="contribution"
                value={a.contribution}
                placeholder="Contribution"
                onChange={(e) =>
                  handleAssociate(i, e)
                }
                className={`input ${
                  errors[
                    `a_contribution_${i}`
                  ]
                    ? "border-red-500"
                    : ""
                }`}
              />
            </div>

            {/* NATIONALITY */}
            <div>
              <label className="label">
                Nationality
              </label>

              <input
                type="text"
                name="nationality"
                value={a.nationality}
                placeholder="Nationality"
                onChange={(e) =>
                  handleAssociate(i, e)
                }
                className={`input ${
                  errors[
                    `a_nationality_${i}`
                  ]
                    ? "border-red-500"
                    : ""
                }`}
              />
            </div>

          </div>

          {/* CAPITAL */}
          <div className="mt-5 bg-blue-50 border border-blue-100 rounded-2xl p-4">

            <div className="flex items-center justify-between">

              <p className="font-medium text-blue-700">
                Capital Percentage
              </p>

              <p className="font-bold text-blue-600">
                {getPercentage(
                  a.shares
                )}
                %
              </p>

            </div>

          </div>

        </div>

      ))}

    </div>

    {/* TOTAL */}
    <div className="mt-8 bg-white border border-gray-200 rounded-3xl p-6 shadow-sm">

      <div className="flex items-center justify-center mb-4">

        <h3 className="font-semibold text-lg">
          Capital Summary
        </h3>

        <button
          type="button"
          onClick={splitCapital}
          className="btn-secondary"
        >
          Split Automatically
        </button>

      </div>

      <div className="flex items-center justify-between">

        <div>

          <p className="text-gray-500 text-sm">
            Total Shares
          </p>

          <p className="text-2xl font-bold">
            {total} DH
          </p>

        </div>

        <div
          className={`
          px-4 py-2 rounded-xl text-sm font-medium
          ${
            total ===
            Number(form.capital)
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }
        `}
        >
          {total ===
          Number(form.capital)
            ? "✔ Correct"
            : "✖ Invalid"}
        </div>

      </div>

      {errors.total && (
        <p className="error mt-3">
          {errors.total}
        </p>
      )}

    </div>

  </div>
)}

       {/* STEP 3 */}
{step === 3 && (
  <div className="card">

    {/* HEADER */}
    <div className="mb-8">

      <h2 className="title mb-2">
        Manager Information
      </h2>

      <p className="text-gray-500 text-sm">
        Add manager legal information
      </p>

    </div>

    {/* CARD */}
    <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-sm">

      {/* TOP */}
      <div className="flex items-center gap-3 mb-8">

        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl">
          👤
        </div>

        <div>

          <h3 className="font-semibold text-lg">
            Company Manager
          </h3>

          <p className="text-sm text-gray-500">
            Manager personal & legal information
          </p>

        </div>

      </div>

      {/* FORM */}
      <div className="form-grid">

        {/* FULL NAME */}
        <div>

          <label className="label">
            Full Name
          </label>

          <input
            name="fullName"
            placeholder="Manager Full Name"
            value={form.manager.fullName}
            onChange={handleManager}
            className={`input ${
              errors.managerName
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.managerName && (
            <p className="error">
              {errors.managerName}
            </p>
          )}

        </div>

        {/* CIN */}
        <div>

          <label className="label">
            CIN
          </label>

          <input
            name="cin"
            placeholder="Manager CIN"
            value={form.manager.cin}
            onChange={handleManager}
            className={`input ${
              errors.managerCin
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.managerCin && (
            <p className="error">
              {errors.managerCin}
            </p>
          )}

        </div>

        {/* ADDRESS */}
        <div className="md:col-span-2">

          <label className="label">
            Address
          </label>

          <input
            name="address"
            placeholder="Manager Address"
            value={form.manager.address}
            onChange={handleManager}
            className={`input ${
              errors.managerAddress
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.managerAddress && (
            <p className="error">
              {errors.managerAddress}
            </p>
          )}

        </div>

        {/* BIRTH DATE */}
        <div>

          <label className="label">
            Birth Date
          </label>

          <input
            type="date"
            name="birthDate"
            value={form.manager.birthDate}
            onChange={handleManager}
            className={`input input-sm ${
              errors.managerBirthDate
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.managerBirthDate && (
            <p className="error">
              {errors.managerBirthDate}
            </p>
          )}

        </div>

        {/* ROLE */}
        <div>

          <label className="label">
            Role
          </label>

          <select
            name="role"
            value={form.manager.role}
            onChange={handleManager}
            className="input"
          >
            <option value="">
              Select Role
            </option>

            <option value="Gérant">
              Gérant
            </option>

            <option value="Gérante">
              Gérante
            </option>

          </select>

        </div>

        {/* PERSONAL ADDRESS */}
        <div className="md:col-span-2">

          <label className="label">
            Personal Address
          </label>

          <input
            name="personalAddress"
            placeholder="Personal Address"
            value={
              form.manager
                .personalAddress
            }
            onChange={handleManager}
            className={`input ${
              errors.managerPersonalAddress
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.managerPersonalAddress && (
            <p className="error">
              {
                errors.managerPersonalAddress
              }
            </p>
          )}

        </div>

        {/* MAIL FORWARD */}
        <div className="md:col-span-2">

          <label className="label">
            Mail Forward Address
          </label>

          <input
            name="mailForwardAddress"
            placeholder="Mail Forward Address"
            value={
              form.manager
                .mailForwardAddress
            }
            onChange={handleManager}
            className={`input ${
              errors.mailForwardAddress
                ? "border-red-500"
                : ""
            }`}
          />

          {errors.mailForwardAddress && (
            <p className="error">
              {
                errors.mailForwardAddress
              }
            </p>
          )}

        </div>

      </div>

      {/* INFO BOX */}
      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-2xl p-5">

        <div className="flex items-start gap-3">

          <div className="text-2xl">
            ℹ️
          </div>

          <div>

            <p className="font-medium text-blue-700 mb-1">
              Legal Information
            </p>

            <p className="text-sm text-blue-600 leading-relaxed">
              Manager information will be used
              automatically in legal documents,
              company statutes and domiciliation
              contracts.
            </p>

          </div>

        </div>

      </div>

    </div>

  </div>
)}

       {/* STEP 4 */}
{step === 4 && (
  <div className="card">

    {/* HEADER */}
    <div className="mb-8">

      <h2 className="title mb-2">
        Domiciliation
      </h2>

      <p className="text-gray-500 text-sm">
        Add domiciliation contract information
      </p>

    </div>

    {/* CARD */}
    <div className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-sm">

      <div className="form-grid">

        {/* COMPANY */}
        <div>
          <label className="label">
           Nom de l'entreprise
          </label>
  <input
    type="text"
    value={
      form.domiciliation.companyName
    }
    onChange={(e) =>
      setForm({
        ...form,
        domiciliation: {
          ...form.domiciliation,
          companyName:
            e.target.value,
        },
      })
    }
    className="input"
    placeholder="company Name"
  />
        </div>

        {/* ADDRESS */}
        <div>
          <label className="label">
            Address
          </label>

          <input
            type="text"
            value={form.domiciliation.address}
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  address:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.domiciliationAddress
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* PRICE */}
        <div>
          <label className="label">
            Price (DH)
          </label>

          <input
            type="number"
            value={form.domiciliation.price}
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  price:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.price
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* DURATION */}
        <div>
          <label className="label">
            Duration (months)
          </label>

          <input
            type="number"
            value={
              form.domiciliation
                .durationMonths
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  durationMonths:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.duration
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* START DATE */}
        <div>
          <label className="label">
            Start Date
          </label>

          <input
            type="date"
            value={
              form.domiciliation
                .startDate
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  startDate:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.startDate
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* END DATE */}
        <div>
          <label className="label">
            End Date
          </label>

          <input
            type="date"
            value={
              form.domiciliation
                .endDate
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  endDate:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.endDate
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* CONTRACT DATE */}
        <div>
          <label className="label">
            Contract Date
          </label>

          <input
            type="date"
            value={
              form.domiciliation
                .contractDate
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  contractDate:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.contractDate
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* CITY */}
        <div>
          <label className="label">
            City
          </label>

          <input
            type="text"
            value={
              form.domiciliation.city
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  city:
                    e.target.value,
                },
              })
            }
            className="input"
          />
        </div>

        {/* REPRESENTATIVE */}
        <div>
          <label className="label">
            Representative Name
          </label>

          <input
            type="text"
            value={
              form.domiciliation
                .representativeName
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  representativeName:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.representativeName
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

        {/* CIN */}
        <div>
          <label className="label">
            Representative CIN
          </label>

          <input
            type="text"
            value={
              form.domiciliation
                .representativeCin
            }
            onChange={(e) =>
              setForm({
                ...form,
                domiciliation: {
                  ...form.domiciliation,
                  representativeCin:
                    e.target.value,
                },
              })
            }
            className={`input ${
              errors.representativeCin
                ? "border-red-500"
                : ""
            }`}
          />
        </div>

      </div>

    </div>

  </div>
)}


{/* STEP 5 */}
{step === 5 && (

  <div className="card">

    {/* HEADER */}
    <div className="mb-8">

      <h2 className="title mb-2">
        Additional Legal Information
      </h2>

      <p className="text-gray-500 text-sm">
        Information required for
        RC and tax documents
      </p>

    </div>

    {/* GRID */}
    <div className="form-grid">

      {/* NEGATIVE CERTIFICATE */}
      <div>

        <label className="label">
          Negative Certificate Date
        </label>

        <input
          type="date"
          value={
            form.negativeCertificateDate
          }
          onChange={(e) =>
            setForm({
              ...form,
              negativeCertificateDate:
                e.target.value,
            })
          }
          className={`input ${
            errors
              .negativeCertificateDate
              ? "border-red-500"
              : ""
          }`}
        />

      </div>

      {/* ENSEIGNE */}
      <div>

        <label className="label">
          Enseigne
        </label>

        <input
          type="text"
          placeholder="AtlasTech"
          value={form.enseigne}
          onChange={(e) =>
            setForm({
              ...form,
              enseigne:
                e.target.value,
            })
          }
          className="input"
        />

      </div>

      {/* FAX */}
      <div>

        <label className="label">
          Fax
        </label>

        <input
          type="text"
          placeholder="0522123456"
          value={form.fax}
          onChange={(e) =>
            setForm({
              ...form,
              fax:
                e.target.value,
            })
          }
          className="input"
        />

      </div>

      

    </div>

  </div>

)}



        {/* STEP 6 */}
        {step === 6 && (
          <div className="card">
            <h2 className="title">Preview Company</h2>

            <div className="border rounded-xl p-4 mb-4">
              <h3 className="font-semibold mb-2">Company Information</h3>
              <p>Type: {form.type}</p>
              <p>Name: {form.name}</p>
              <p>Address: {form.address}</p>
              <p>Capital: {form.capital}</p>
              
              <div className="text-sm text-gray-600">
              <p>
  Activity:
  </p>
  <ul className="list-disc ml-5">
    {form.activity.map((a, i) => (
      <li key={i}>{a}</li>
    ))}
  </ul>

</div>

<p>ICE: {form.ice}</p>
<p>RC: {form.rc}</p>
<p>IF: {form.ifNumber}</p>
<p>Phone: {form.phone}</p>
<p>Email: {form.email}</p>
<p>Tribunal: {form.tribunal}</p>


            </div>

            <div className="border rounded-xl p-4 mb-4">
              <h3 className="font-semibold mb-2">
                Associates ({form.associates.length})
              </h3>
              {form.associates.map((a, i) => (
                <div key={i} className="mb-2">
                  <p>Associate {i + 1}</p>
                  <p>CIN: {a.cin}</p>
                  <p>Shares: {a.shares}</p>
                  <p>Nationality: {a.nationality}</p>
<p>Contribution: {a.contribution}</p>
                </div>
              ))}
            </div>

            <div className="border rounded-xl p-4">
              <h3 className="font-semibold mb-2">Manager</h3>
              <p>{form.manager.fullName}</p>
              <p>{form.manager.cin}</p>
              <p>{form.manager.address}</p>
              <p>Birth Date: {form.manager.birthDate}</p>
<p>Role: {form.manager.role}</p>
<p>
  Personal Address:
  {form.manager.personalAddress}
</p>
            </div>

            <div className="border rounded-xl p-4 mt-4">
  <h3 className="font-semibold mb-2">
    Domiciliation
  </h3>

  <p>
    Company:
    {form.domiciliation.companyName}
  </p>

  <p>
    Address:
    {form.domiciliation.address}
  </p>

  <p>
    Duration:
    {form.domiciliation.durationMonths} months
  </p>

  <p>
    Price:
    {form.domiciliation.price} DH
  </p>
</div>


          </div>
        )}

        {/* NAV */}
        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button onClick={prev} className="btn-secondary">
              Previous
            </button>
          )}

          {step < 6 ? (
            <button
              onClick={next}
              disabled={
  (step === 1 && !form.type) ||
  (step === 2 &&
    form.associates.reduce(
      (sum, a) => sum + Number(a.shares || 0),
      0
    ) !== Number(form.capital))
}
            className={`px-6 py-2 rounded-lg text-white transition ${
  (step === 1 && !form.type) ||
  (step === 2 &&
    form.associates.reduce(
      (sum, a) => sum + Number(a.shares || 0),
      0
    ) !== Number(form.capital))
    ? "bg-gray-300 cursor-not-allowed"
    : "bg-blue-600 hover:bg-blue-700"
}`}         >
              Next
            </button>
          ) : (
            <button onClick={handleGenerate} className="btn-success">
              Generate Documents
            </button>
          )}
        </div>

      </div>
    </div>
  </div>
);
}
export default CreateCompany;























