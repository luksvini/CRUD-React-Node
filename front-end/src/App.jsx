import "./App.css";
import NavBar from "./components/NavBar";
import TableList from "./components/TableList";
import ModalForm from "./components/ModalForm";
import { useEffect, useState } from "react";
import supabase from "./supabase";
import ScrollButons from "./components/ScrollButons";

const TABELA = "clients_table";

// Traduz o erro do Supabase em uma mensagem clara para o usuário
function mensagemDeErro(error, acao) {
  if (error?.code === "23505") {
    // violação de unicidade no Postgres/Supabase
    return "Este e-mail já está em uso. Tente outro.";
  }
  return `Não foi possível ${acao} o cliente. Tente novamente.`;
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [searchTerm, setSearchTerm] = useState("");
  const [clientData, setClientData] = useState(null);
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchClients = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase.from(TABELA).select("*");
      if (error) throw error;
      setTableData(data);
    } catch (err) {
      console.error(err);
      setError("Não foi possível carregar os clientes. Tente novamente em instantes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleOpen = (mode, client) => {
    setModalMode(mode);
    setClientData(
      mode === "add"
        ? { name: "", email: "", job: "", rate: "", isactive: false }
        : client
    );
    setIsOpen(true);
  };

  // Retorna true quando salvou, para o formulário saber se pode fechar
  const handleSubmit = async (newClientData) => {
    const adicionando = modalMode === "add";
    try {
      if (adicionando) {
        const { data, error } = await supabase
          .from(TABELA)
          .insert([newClientData])
          .select();
        if (error) throw error;
        if (data?.length > 0) {
          setTableData((prev) => [...prev, data[0]]);
        }
      } else {
        const { data, error } = await supabase
          .from(TABELA)
          .update(newClientData)
          .eq("id", clientData.id)
          .select();
        if (error) throw error;
        setTableData((prev) =>
          prev.map((client) => (client.id === clientData.id ? data[0] : client))
        );
      }
      setIsOpen(false);
      return true;
    } catch (err) {
      console.error("Erro ao salvar cliente: ", err);
      alert(mensagemDeErro(err, adicionando ? "cadastrar" : "atualizar"));
      return false;
    }
  };

  // Quando a tabela fica vazia, o contador de IDs volta para 1
  const resetarIdSeVazia = async () => {
    const { error } = await supabase.rpc("reset_clients_table_id");
    if (error) throw error;
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este cliente?")) return;
    try {
      const { error } = await supabase.from(TABELA).delete().eq("id", id);
      if (error) throw error;
      const restantes = tableData.filter((client) => client.id !== id);
      setTableData(restantes);
      if (restantes.length === 0) await resetarIdSeVazia();
    } catch (err) {
      console.error(err);
      setError("Não foi possível excluir o cliente. Tente novamente.");
    }
  };

  const handleDeleteAll = async () => {
    if (!window.confirm("Tem certeza que deseja excluir TODOS os clientes? Essa ação não pode ser desfeita.")) return;
    try {
      const { error } = await supabase.from(TABELA).delete().neq("id", -1);
      if (error) throw error;
      setTableData([]);
      await resetarIdSeVazia();
    } catch (err) {
      console.error(err);
      setError("Não foi possível excluir os clientes. Tente novamente.");
    }
  };

  return (
    <>
      <NavBar
        onOpen={() => handleOpen("add")}
        onSearch={setSearchTerm}
        onDeleteAll={handleDeleteAll}
        hasClients={tableData.length > 0}
      />

      {error && (
        <div role="alert" className="bg-red-500 text-white text-center p-3 flex justify-center gap-4 items-center">
          <span>{error}</span>
          <button className="underline" onClick={fetchClients}>Tentar de novo</button>
        </div>
      )}

      <TableList
        tableData={tableData}
        handleOpen={handleOpen}
        onDelete={handleDelete}
        searchTerm={searchTerm}
        loading={loading}
      />

      <ModalForm
        isOpen={isOpen}
        OnSubmit={handleSubmit}
        onClose={() => setIsOpen(false)}
        mode={modalMode}
        clientData={clientData}
      />

      <ScrollButons />
    </>
  );
}

export default App;
