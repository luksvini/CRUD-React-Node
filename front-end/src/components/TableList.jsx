import React from "react";

const formatarValor = (valor) =>
  Number(valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const TableList = ({ handleOpen, tableData, onDelete, searchTerm, loading }) => {
  const termo = searchTerm.toLowerCase();

  const filteredData = tableData
    .filter(
      (client) =>
        client.name.toLowerCase().includes(termo) ||
        client.email.toLowerCase().includes(termo) ||
        client.job.toLowerCase().includes(termo)
    )
    .sort((a, b) => a.id - b.id);

  return (
    <div className="overflow-x-auto mt-0">
      <table className="min-w-full rounded-lg shadow-lg dark:bg-gray-800 bg-white dark:text-white text-black">
        <thead className="bg-blue-600 text-white dark:bg-blue-800">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Nome</th>
            <th className="px-4 py-2 text-left">E-mail</th>
            <th className="px-4 py-2 text-left">Cargo</th>
            <th className="px-4 py-2 text-left">Valor</th>
            <th className="px-4 py-2 text-left">Status</th>
            <th className="px-4 py-2 text-center">Ações</th>
          </tr>
        </thead>

        <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-300 dark:divide-gray-600">
          {loading && (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-gray-300">
                Carregando clientes... (o primeiro acesso pode levar alguns segundos)
              </td>
            </tr>
          )}

          {!loading && filteredData.length === 0 && (
            <tr>
              <td colSpan={7} className="px-4 py-10 text-center text-gray-300">
                {tableData.length === 0
                  ? "Nenhum cliente cadastrado. Clique em \"Novo cliente\" para começar."
                  : "Nenhum cliente encontrado para essa busca."}
              </td>
            </tr>
          )}

          {filteredData.map((client) => (
            <tr key={client.id} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              <td className="px-4 py-3 text-black dark:text-white">{client.id}</td>
              <td className="px-4 py-3 text-black dark:text-white">{client.name}</td>
              <td className="px-4 py-3 text-black dark:text-white">{client.email}</td>
              <td className="px-4 py-3 text-black dark:text-white">{client.job}</td>
              <td className="px-4 py-3 text-black dark:text-white">{formatarValor(client.rate)}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-4 py-1 rounded-full font-semibold text-sm transition
                  ${client.isactive ? "bg-green-500 dark:bg-green-700 text-white" : "bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-200"}`}
                >
                  {client.isactive ? "Ativo" : "Inativo"}
                </span>
              </td>
              <td className="px-4 py-3 flex items-center justify-center gap-2">
                <button
                  onClick={() => handleOpen("edit", client)}
                  className="bg-yellow-500 dark:bg-yellow-600 cursor-pointer hover:bg-yellow-600 dark:hover:bg-yellow-500 text-white px-3 py-1 rounded-md transition"
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(client.id)}
                  className="bg-red-500 dark:bg-red-600 cursor-pointer hover:bg-red-600 dark:hover:bg-red-500 text-white px-3 py-1 rounded-md transition"
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableList;
