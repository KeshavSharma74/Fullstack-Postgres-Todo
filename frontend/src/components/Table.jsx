import React from 'react'

const Table = ({onAddEmployee}) => {


const clients = [
  { name: "Keshav Sharma", email: "keshav.sharma@example.com", job: "Full Stack Developer", rate: 120, isactive: true },
  { name: "Tanya Mukhija", email: "tanya.mukhija@example.com", job: "UI/UX Designer", rate: 95, isactive: true },
  { name: "Rahul Mehta", email: "rahul.mehta@example.com", job: "Backend Engineer", rate: 110, isactive: false },
  { name: "Sneha Kapoor", email: "sneha.kapoor@example.com", job: "Frontend Developer", rate: 105, isactive: true },
  { name: "Arjun Verma", email: "arjun.verma@example.com", job: "Project Manager", rate: 150, isactive: true },
  { name: "Simran Kaur", email: "simran.kaur@example.com", job: "QA Engineer", rate: 90, isactive: false },
  { name: "Vikram Singh", email: "vikram.singh@example.com", job: "DevOps Engineer", rate: 130, isactive: true },
  { name: "Ananya Gupta", email: "ananya.gupta@example.com", job: "Data Scientist", rate: 160, isactive: true },
  { name: "Rohan Patel", email: "rohan.patel@example.com", job: "Mobile Developer", rate: 115, isactive: false },
  { name: "Meera Joshi", email: "meera.joshi@example.com", job: "HR Manager", rate: 100, isactive: true },
];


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
            {
                clients.map( (client,index) => (
                        <tr key={index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200">
                            <th
                            scope="row"
                            className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                            >
                            {index+1}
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
                                onClick={onAddEmployee}
                            >
                                Update
                            </button>
                            </td>
                            <td>
                            <button
                                type="button"
                                className="focus:outline-none text-white bg-red-700 hover:bg-red-800 
                                focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 
                                me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
                            >
                                Delete
                            </button>
                            </td>
                        </tr>
                ) )
            }
        </tbody>
      </table>
    </div>
  )
}

export default Table
