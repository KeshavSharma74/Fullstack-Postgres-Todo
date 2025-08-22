import React, { useEffect, useState } from 'react'
import axios from "axios"

const Table = ({onEditEmployee, name}) => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://employee-management-system-postgres-two.vercel.app/api/v1/get-employees');
        // console.log("response : ", response);
        setClients(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchData();
  },[])

  const handleDelete = async(id)=>{
    try{
      const response = await axios.delete(`https://employee-management-system-postgres-two.vercel.app/api/v1/delete-employee/${id}`);
      if(response.data.data){
        console.log("Employee Deleted Successfully.");
      }
      else{
        console.log("Employee cannot be deleted :", response)
      }
    }
    catch(error){
      console.log("Employee cannot be deleted : ",error);
    }
  }

  // ✅ filter clients by search term (case-insensitive)
  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(name.toLowerCase())
  );

  return (
    <div className="mt-3 relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3"></th>
            <th scope="col" className="px-6 py-3">Name</th>
            <th scope="col" className="px-6 py-3">Email</th>
            <th scope="col" className="px-6 py-3">Job</th>
            <th scope="col" className="px-6 py-3">Rate</th>
            <th scope="col" className="px-6 py-3">Status</th>
            <th scope="col" className="px-6 py-3"></th>
            <th scope="col" className="px-6 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {filteredClients.length > 0 ? (
            filteredClients.map((client, index) => (
              <tr key={index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                <th
                  scope="row"
                  className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                >
                  {index + 1}
                </th>
                <td className="px-6 py-4">{client.name}</td>
                <td className="px-6 py-4">{client.email}</td>
                <td className="px-6 py-4">{client.job}</td>
                <td className="px-6 py-4">{client.rate}</td>
                <td className="px-6 py-4">
                  {client.isactive ? (
                    <button
                      type="button"
                      className="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 
                                focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center 
                                me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                    >
                      Active
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="text-blue-700 border border-blue-700 hover:bg-blue-100 focus:outline-none 
                                focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center 
                                me-2 mb-2 dark:border-blue-500 dark:text-blue-500 dark:hover:bg-gray-800 dark:hover:text-white 
                                dark:focus:ring-blue-800"
                    >
                      Inactive
                    </button>
                  )}
                </td>
                <td>
                  <button
                    type="button"
                    className="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 
                                focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 
                                mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
                    onClick={() => onEditEmployee(client)}
                    
                  >
                    Update
                  </button>
                </td>
                <td>
                  <button
                    type="button"
                    onClick={ ()=>handleDelete(client.id)}
                    className="focus:outline-none text-white bg-red-700 hover:bg-red-800 
                                focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 
                                me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center py-4 text-gray-500">
                No employees found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Table