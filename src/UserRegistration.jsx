import { useState } from "react";

// Each department has its own list of job positions
const JOBS = {
  Accounting: ["Accountant", "Auditor", "Financial Analyst"],
  "Information Technology": ["Developer", "System Analyst", "UI/UX Designer"],
  Marketing: ["Marketing Officer", "Content Creator", "Sales Executive"],
};

const GENDERS = ["Male", "Female", "Others"];
const HOBBIES = ["Music", "Movies", "Plastic Model"];
const TEXT_FIELDS = [
  ["username", "Username"],
  ["firstname", "Firstname"],
  ["lastname", "Lastname"],
];

const DEFAULTS = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "Male",
  hobbies: [],
  department: "Accounting",
  job: "Accountant",
};

const CSS = `
  .reg { max-width: 520px; margin: 40px auto; padding: 24px; font-family: system-ui, sans-serif;
         color: #1f2933; background: #fff; border: 1px solid #cbd2d9; border-top: 4px solid #1d35d8; }
  .reg h1 { margin: 0 0 20px; font-size: 1.5rem; }
  .row { display: grid; grid-template-columns: 130px 1fr; gap: 12px; margin-bottom: 14px; align-items: center; }
  .row input:not([type]), .row select { padding: 8px; font: inherit; border: 1px solid #7b8794; border-radius: 4px; }
  .choices { display: flex; flex-wrap: wrap; gap: 14px; }
  .actions { display: flex; justify-content: flex-end; gap: 10px; border-top: 1px solid #cbd2d9; padding-top: 16px; }
  .actions button { padding: 8px 20px; font: inherit; border: 1px solid #7b8794; border-radius: 6px; cursor: pointer; }
  .actions button[type="submit"] { background: #1d35d8; border-color: #1d35d8; color: #fff; }
  .result { margin-top: 24px; }
  @media (max-width: 480px) { .row { grid-template-columns: 1fr; gap: 4px; } }
`;

export default function UserRegistration() {
  const [form, setForm] = useState(DEFAULTS);
  const [submitted, setSubmitted] = useState(null);

  // Works for text inputs, radio buttons and the job dropdown
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  // Changing department also resets the job to that department's first job
  function handleDepartment(e) {
    const department = e.target.value;
    setForm({ ...form, department, job: JOBS[department][0] });
  }

  // Add the hobby if checked, remove it if unchecked
  function handleHobby(e) {
    const { value, checked } = e.target;
    const hobbies = checked
      ? [...form.hobbies, value]
      : form.hobbies.filter((h) => h !== value);
    setForm({ ...form, hobbies });
  }

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setSubmitted(form);
  }

  function handleReset() {
    setForm(DEFAULTS);
    setSubmitted(null);
  }

  return (
    <div className="reg">
      <style>{CSS}</style>
      <h1>User Registration</h1>

      <form onSubmit={handleSubmit}>
        {TEXT_FIELDS.map(([name, label]) => (
          <div className="row" key={name}>
            <label htmlFor={name}>{label}</label>
            <input id={name} name={name} value={form[name]} onChange={handleChange} required />
          </div>
        ))}

        <div className="row">
          <span>Gender</span>
          <div className="choices">
            {GENDERS.map((g) => (
              <label key={g}>
                <input type="radio" name="gender" value={g}
                  checked={form.gender === g} onChange={handleChange} /> {g}
              </label>
            ))}
          </div>
        </div>

        <div className="row">
          <span>Hobbies</span>
          <div className="choices">
            {HOBBIES.map((h) => (
              <label key={h}>
                <input type="checkbox" value={h}
                  checked={form.hobbies.includes(h)} onChange={handleHobby} /> {h}
              </label>
            ))}
          </div>
        </div>

        <div className="row">
          <label htmlFor="department">Department</label>
          <select id="department" value={form.department} onChange={handleDepartment}>
            {Object.keys(JOBS).map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>

        <div className="row">
          <label htmlFor="job">Job Position</label>
          <select id="job" name="job" value={form.job} onChange={handleChange}>
            {JOBS[form.department].map((j) => <option key={j}>{j}</option>)}
          </select>
        </div>

        <div className="actions">
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {submitted && (
        <div className="result">
          {[
            ...TEXT_FIELDS.map(([name, label]) => [label, submitted[name]]),
            ["Gender", submitted.gender],
            ["Hobbies", submitted.hobbies.join(", ") || "None"],
            ["Department", submitted.department],
            ["Job", submitted.job],
          ].map(([label, value]) => (
            <div className="row" key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
