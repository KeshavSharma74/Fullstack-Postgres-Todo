import axios from "axios";

const Modal = ({ isOpen, onClose,employeeName,setEmployeeName,email,setEmail,salary,setSalary,status,setStatus,job,setJob,editingEmployee }) => {

  if (!isOpen) return null;

  const handleSubmit = async(e) => {
    e.preventDefault();

    const employeeData = {
      name:employeeName,
      email,
      job,
      rate:salary,
      isactive:status==="Active",
    };

    try{
      let response;
      if(editingEmployee) {
        // Update existing employee
        response = await axios.put(`https://employee-management-system-postgres-two.vercel.app/api/v1/update-employee/${editingEmployee.id}`, employeeData);
        console.log("Employee updated successfully");
      } else {
        // Create new employee
        response = await axios.post('https://employee-management-system-postgres-two.vercel.app/api/v1/create-employee', employeeData);
        console.log("Employee created successfully");
      }

      if(response.data.success){
        console.log(editingEmployee ? "Employee updated successfully" : "Employee created successfully");
      }
      else{
        console.log("Employee operation failed:", response);
      }
    }
    catch(error){
      console.log(error);
    }

    onClose(); // close modal
  };

  return (
    <div
      id="crud-modal"
      tabIndex="-1"
      aria-hidden="true"
      className="fixed inset-0 z-50 flex justify-center items-center bg-black/30"
    >
      <div className="relative p-4 w-full max-w-md max-h-full">
        <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
          {/* Header */}
          <div
            className="flex items-center justify-between p-4 md:p-5 border-b 
            rounded-t dark:border-gray-600 border-gray-200"
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {editingEmployee ? "Update Employee" : "Create New Employee"}
            </h3>
            <button
              type="button"
              className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 
              rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center 
              dark:hover:bg-gray-600 dark:hover:text-white"
              onClick={onClose}
            >
              <svg
                className="w-3 h-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 14"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                />
              </svg>
              <span className="sr-only">Close modal</span>
            </button>
          </div>

          {/* Body */}
          <form className="p-4 md:p-5" onSubmit={handleSubmit}>
            <div className="grid gap-4 mb-4 grid-cols-2">
              <div className="col-span-2">
                <label
                  htmlFor="name"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={employeeName}
                  onChange={(e) => setEmployeeName(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm 
                  rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                  dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white 
                  dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Enter Name"
                  required
                />
              </div>

              <div className="col-span-2">
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm 
                  rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                  dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white 
                  dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Enter Email"
                  required
                />
              </div>

              <div className="col-span-2">
                <label
                  htmlFor="job"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Job
                </label>
                <input
                  type="text"
                  id="job"
                  value={job}
                  onChange={(e) => setJob(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm 
                  rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                  dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white 
                  dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Enter Job"
                  required
                />
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label
                  htmlFor="salary"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Salary
                </label>
                <input
                  type="number"
                  id="salary"
                  value={salary}
                  onChange={(e) => setSalary(Number(e.target.value))}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm 
                  rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 
                  dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white 
                  dark:focus:ring-primary-500 dark:focus:border-primary-500"
                  placeholder="Enter Salary"
                  required
                />
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label
                  htmlFor="status"
                  className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                >
                  Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm 
                  rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 
                  dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white 
                  dark:focus:ring-primary-500 dark:focus:border-primary-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Footer button */}
            <button
              type="submit"
              className="text-white inline-flex items-center bg-blue-700 hover:bg-blue-800 
              focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm 
              px-5 py-2.5 my-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 
              dark:focus:ring-blue-800 "
            >
              {editingEmployee ? "Update Employee" : "Save Employee"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Modal;