import { useState, useEffect } from "react";
import api from "../api/axios";
import { X } from "lucide-react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EmployeeForm({
  token,
  onSuccess,
  employeeToEdit,
  clearEdit,
  closeModal,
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
  closeModal: () => void;
}) {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number | undefined>();
  const [address, setAddress] = useState("");
  const [salary, setSalary] = useState<number | undefined>();
  const [sanction, setSanction] = useState("");
  const [isError, setIsError] = useState(false);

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
    setIsError(false); // reset avant submit
    try {
      if (employeeToEdit) {
        await api.put(
          `/employees/${employeeToEdit._id}`,
          { name, age, address, salary, sanction },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        clearEdit();
        toast.success("Employé modifié avec succès !");
      } else {
        await api.post(
          "/employees",
          { name, age, address, salary, sanction },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Employé ajouté avec succès !");
      }

      setName("");
      setAge(undefined);
      setAddress("");
      setSalary(undefined);
      setSanction("");
      onSuccess();
      closeModal();
    } catch (err) {
      console.error(err);
      setIsError(true); // active l’état erreur
      toast.error("Erreur lors de l'enregistrement !" );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded shadow-lg w-full max-w-lg p-6 relative">
        <X
          size={24}
          onClick={closeModal}
          className="absolute top-4 right-4 text-red-500 hover:text-red-700 cursor-pointer"
        />
        <h2 className="text-xl font-semibold mb-4">
          {employeeToEdit ? "Modifier un employé" : "Ajouter un employé"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Nom */}
          <div
            className={`relative w-full min-h-[48px] border rounded px-3 py-2 shadow-sm mr-4 focus-within:ring-2 focus-within:ring-teal-500 transition-all duration-300 ${
              isError
                ? "border-red-500 focus-within:ring-red-300"
                : "border-gray-300 focus-within:border-teal-500"
            }`}
          >
            <label className="absolute -top-2 left-2 -mt-px inline-block px-1 bg-white text-xs font-medium text-gray-900 first-letter:capitalize">
              Nom
            </label>
            <input
              className="w-full border-0 rounded p-2 focus:ring-0 outline-none"
              placeholder="Nom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Âge */}
          <div
            className={`relative w-full min-h-[48px] border rounded px-3 py-2 shadow-sm mr-4 focus-within:ring-2 focus-within:ring-teal-500 transition-all duration-300 ${
              isError
                ? "border-red-500 focus-within:ring-red-300"
                : "border-gray-300 focus-within:border-teal-500"
            }`}
          >
            <label className="absolute -top-2 left-2 -mt-px inline-block px-1 bg-white text-xs font-medium text-gray-900">
              Âge
            </label>
            <input
              className="w-full border-0 rounded p-2 focus:ring-0 outline-none"
              type="number"
              placeholder="Âge"
              value={age || ""}
              onChange={(e) => setAge(Number(e.target.value))}
              required
            />
          </div>

          {/* Adresse */}
          <div
            className={`relative w-full min-h-[48px] border rounded px-3 py-2 shadow-sm mr-4 focus-within:ring-2 focus-within:ring-teal-500 transition-all duration-300 ${
              isError
                ? "border-red-500 focus-within:ring-red-300"
                : "border-gray-300 focus-within:border-teal-500"
            }`}
          >
            <label className="absolute -top-2 left-2 -mt-px inline-block px-1 bg-white text-xs font-medium text-gray-900">
              Adresse
            </label>
            <input
              className="w-full border-0 rounded p-2 focus:ring-0 outline-none"
              placeholder="Adresse"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
            />
          </div>

          {/* Salaire */}
          <div
            className={`relative w-full min-h-[48px] border rounded px-3 py-2 shadow-sm mr-4 focus-within:ring-2 focus-within:ring-teal-500 transition-all duration-300 ${
              isError
                ? "border-red-500 focus-within:ring-red-300"
                : "border-gray-300 focus-within:border-teal-500"
            }`}
          >
            <label className="absolute -top-2 left-2 -mt-px inline-block px-1 bg-white text-xs font-medium text-gray-900">
              Salaire
            </label>
            <input
              className="w-full border-0 rounded p-2 focus:ring-0 outline-none"
              type="number"
              placeholder="Salaire"
              value={salary || ""}
              onChange={(e) => setSalary(Number(e.target.value))}
              required
            />
          </div>

          {/* Sanction */}
          <div
            className={`relative w-full min-h-[48px] border rounded px-3 py-2 shadow-sm mr-4 focus-within:ring-2 focus-within:ring-teal-500 transition-all duration-300 ${
              isError
                ? "border-red-500 focus-within:ring-red-300"
                : "border-gray-300 focus-within:border-teal-500"
            }`}
          >
            <label className="absolute -top-2 left-2 -mt-px inline-block px-1 bg-white text-xs font-medium text-gray-900">
              Sanction
            </label>
            <textarea
              className="w-full border-0 rounded p-2 focus:ring-0 outline-none"
              placeholder="Sanction"
              value={sanction || ""}
              onChange={(e) => setSanction(e.target.value)}
            />
          </div>

          {/* Boutons */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-teal-600 text-white hover:bg-teal-700"
            >
              {employeeToEdit ? "Enregistrer" : "Ajouter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
