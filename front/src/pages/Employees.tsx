import { useEffect, useState } from "react";
import api from "../api/axios";
import EmployeeForm from "../components/EmployeeForm";

interface Employee {
  _id: string;
  name: string;
  age?: number;
  address?: string;
  salary?: number;
  sanction?: string;
}

export default function Employees({ token }: { token: string }) {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);

  const fetchEmployees = async () => {
    const res = await api.get("/employees", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cet employé ?")) return;

    try {
      await api.delete(`/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees((prev) => prev.filter((emp) => emp._id !== id));
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la suppression");
    }
  };

  const handleEdit = (emp: Employee) => {
    setEmployeeToEdit(emp);
  };

  const clearEdit = () => {
    setEmployeeToEdit(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Employees</h1>
      <EmployeeForm
        token={token}
        onSuccess={fetchEmployees}
        employeeToEdit={employeeToEdit || undefined}
        clearEdit={clearEdit}
      />

      <table className="w-full mt-6 border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2">Name</th>
            <th className="border px-2">Age</th>
            <th className="border px-2">Address</th>
            <th className="border px-2">Salary</th>
            <th className="border px-2">Sanction</th>
            <th className="border px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id}>
              <td className="border px-2">{emp.name}</td>
              <td className="border px-2">{emp.age}</td>
              <td className="border px-2">{emp.address}</td>
              <td className="border px-2">{emp.salary}</td>
              <td className="border px-2">{emp.sanction}</td>
              <td className="border px-2 flex gap-2">
                <button
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                  onClick={() => handleEdit(emp)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded"
                  onClick={() => handleDelete(emp._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
