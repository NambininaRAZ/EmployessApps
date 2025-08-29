import { useEffect, useState } from "react";
import { Plus, Edit3, Trash2 } from "lucide-react";
import api from "../api/axios";
import EmployeeForm from "../components/EmployeeForm";
import { toast } from "react-toastify";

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
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 👇 Nouveau state pour la confirmation de suppression
  const [employeeToDelete, setEmployeeToDelete] = useState<Employee | null>(
    null
  );

  const fetchEmployees = async () => {
    const res = await api.get("/employees", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEmployees(res.data);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const confirmDelete = (emp: Employee) => {
    setEmployeeToDelete(emp); // ouvre le modal
  };

  const handleDelete = async () => {
    if (!employeeToDelete) return;

    try {
      await api.delete(`/employees/${employeeToDelete._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmployees((prev) =>
        prev.filter((emp) => emp._id !== employeeToDelete._id)
      );
      toast.success("Employé supprimé avec succès !");
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de la suppression");
    } finally {
      setEmployeeToDelete(null); // ferme le modal
    }
  };

  const handleEdit = (emp: Employee) => {
    setEmployeeToEdit(emp);
    setIsModalOpen(true);
  };

  const clearEdit = () => {
    setEmployeeToEdit(null);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Liste des employés</h1>
        <button
          onClick={() => {
            setEmployeeToEdit(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700 transition"
        >
          <Plus size={18} /> Nouveau
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl shadow-md border border-gray-200">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wide">
            <tr>
              <th className="px-4 py-3">Nom</th>
              <th className="px-4 py-3">Âge</th>
              <th className="px-4 py-3">Adresse</th>
              <th className="px-4 py-3">Salaire</th>
              <th className="px-4 py-3">Sanction</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length > 0 ? (
              employees.map((emp, idx) => (
                <tr
                  key={emp._id}
                  className={`border-t border-gray-200 ${
                    idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="px-4 py-3">{emp.name}</td>
                  <td className="px-4 py-3">{emp.age ?? "-"}</td>
                  <td className="px-4 py-3">{emp.address ?? "-"}</td>
                  <td className="px-4 py-3">{emp.salary ?? "-"}</td>
                  <td className="px-4 py-3">{emp.sanction ?? "-"}</td>
                  <td className="px-4 py-3 flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition"
                    >
                      <Edit3 size={18} />
                    </button>
                    <button
                      onClick={() => confirmDelete(emp)}
                      className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-6 text-gray-500 italic"
                >
                  Aucun employé trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal add/edit */}
      {isModalOpen && (
        <EmployeeForm
          token={token}
          onSuccess={fetchEmployees}
          employeeToEdit={employeeToEdit || undefined}
          clearEdit={clearEdit}
          closeModal={() => setIsModalOpen(false)}
        />
      )}

      {/* Modal confirmation suppression */}
      {employeeToDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm relative">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Confirmation
            </h2>
            <p className="text-gray-600 mb-6">
              Êtes-vous sûr de supprimer{" "}
              <span className="font-semibold text-red-600">
                {employeeToDelete.name}
              </span>{" "}
              ?
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEmployeeToDelete(null)}
                className="px-6 py-2 rounded bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
              >
                Non
              </button>
              <button
                onClick={handleDelete}
                className="px-6 py-2 rounded bg-red-600 text-white hover:bg-red-700 transition"
              >
                Oui
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
