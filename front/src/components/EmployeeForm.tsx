import { useState, useEffect } from "react";
import api from "../api/axios";

export default function EmployeeForm({
  token,
  onSuccess,
  employeeToEdit,
  clearEdit,
}: {
  token: string;
  onSuccess: () => void;
  employeeToEdit?: {
    _id: string;
    name: string;
    age?: number;
    address?: string;
    salary?: number;
    sanction?: string;
  };
  clearEdit: () => void;
}) {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | undefined>();
  const [address, setAddress] = useState("");
  const [salary, setSalary] = useState<number | undefined>();
  const [sanction, setSanction] = useState("");

  // Remplir le formulaire si édition
  useEffect(() => {
    if (employeeToEdit) {
      setName(employeeToEdit.name);
      setAge(employeeToEdit.age);
      setAddress(employeeToEdit.address || "");
      setSalary(employeeToEdit.salary);
      setSanction(employeeToEdit.sanction || "");
    }
  }, [employeeToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (employeeToEdit) {
        // Update
        await api.put(
          `/employees/${employeeToEdit._id}`,
          { name, age, address, salary, sanction },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        clearEdit();
      } else {
        // Create
        await api.post(
          "/employees",
          { name, age, address, salary, sanction },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      // Reset
      setName("");
      setAge(undefined);
      setAddress("");
      setSalary(undefined);
      setSanction("");
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'enregistrement");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        className="border p-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        className="border p-2"
        type="number"
        placeholder="Age"
        value={age || ""}
        onChange={(e) => setAge(Number(e.target.value))}
      />
      <input
        className="border p-2"
        placeholder="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <input
        className="border p-2"
        type="number"
        placeholder="Salary"
        value={salary || ""}
        onChange={(e) => setSalary(Number(e.target.value))}
      />
      <input
        className="border p-2"
        placeholder="Sanction"
        value={sanction || ""}
        onChange={(e) => setSanction(e.target.value)}
      />
      <button className="bg-green-600 text-white px-4 rounded">
        {employeeToEdit ? "Save" : "Add"}
      </button>
    </form>
  );
}
