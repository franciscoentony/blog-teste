import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function Formulario(props) {

    const router = useRouter();
    
    const handleSave = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const dadosParaEnviar = Object.fromEntries(formData.entries());

        try {
            const response = await axios.post("http://localhost:8000/api/posts/", dadosParaEnviar);

            if (response.status === 201) {
                alert("Publicação criada com sucesso!");
                // Agora o 'router' vai funcionar!
                router.refresh(); 
                props.event();    
            }
        } catch (error) {
            console.error("Erro na API:", error.response?.data || error.message);
            alert("Erro ao salvar: " + JSON.stringify(error.response?.data));
        }
    };
return (
    <div className="flex flex-col items-center justify-center h-screen dark">
        <div className="w-full max-w-md bg-gray-800 rounded-4xl shadow-md p-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-200">Criar Publicação</h2>
                <button className="text-white cursor-pointer" onClick={props.event}>
                    <FontAwesomeIcon icon={faXmark} size="xl" />
                </button>
            </div>

            <form className="flex flex-wrap" onSubmit={handleSave}>
                <input
                    type="text"
                    className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 w-full md:w-[48%] mr-[2%]"
                    placeholder="Titulo"
                    name="titulo"
                />
                <input
                    type="text"
                    className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 w-full md:w-[48%] ml-[2%]"
                    placeholder="Categoria"
                    name="categoria"
                />
                <input
                    type="text"
                    className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 w-full md:w-[48%] mr-[2%]"
                    placeholder="Autor"
                    name="autor"
                />
                <input
                    type="date"
                    className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-4 focus:bg-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 transition ease-in-out duration-150 w-full md:w-[48%] ml-[2%]"
                    placeholder="Data"
                    name="data"
                />
                <button className="border-none flex px-6 py-3 bg-[#488aec] text-[#ffffff] text-[0.75rem] leading-4 font-bold text-center cursor-pointer uppercase align-middle items-center rounded-lg select-none gap-3 [box-shadow:0_4px_6px_-1px_#488aec31,0_2px_4px_-1px_#488aec17] [transition:all_0.6s_ease] mb-4">
                    <svg
                        aria-hidden="true"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            strokeWidth="2"
                            stroke="#fffffff"
                            d="M13.5 3H12H8C6.34315 3 5 4.34315 5 6V18C5 19.6569 6.34315 21 8 21H11M13.5 3L19 8.625M13.5 3V7.625C13.5 8.17728 13.9477 8.625 14.5 8.625H19M19 8.625V11.8125"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                        ></path>
                        <path
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2"
                            stroke="#fffffff"
                            d="M17 15V18M17 21V18M17 18H14M17 18H20"
                        ></path>
                    </svg>
                    ADD FILE
                </button>
                <textarea
                    name="descricao"
                    className="bg-gray-700 text-gray-200 border-0 rounded-md p-2 mb-auto md:mb-auto md:w-full md:h-auto md:min-h-25 md:max-h-25 md:grow md:shrink md:flex-auto focus:bg-gray-md:focus:outline-none:focus:ring-blue-md:focus:border-transparent transition ease-in-out duration-fastest"
                    placeholder="Descrição"
                ></textarea>

                <button
                    type="submit"
                    className="bg-linear-to-r cursor-pointer from-indigo-500 to-blue-500 text-white font-bold py-2 px-4 rounded-md mt-4 hover:bg-indigo-600 hover:to-blue-600 transition ease-in-out duration-150"
                >
                    Submit
                </button>
            </form>
        </div>
    </div>

);
}