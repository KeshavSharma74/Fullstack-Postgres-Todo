import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Table from './components/Table'
import Modal from './components/Modal'

const App = () => {

  const [isModelOpen,setIsModelOpen] = useState(true);

  return (
    <div className='bg-[#101828] min-h-[100vh] pt-2' >
      <Navbar onAddEmployee={ ()=> setIsModelOpen(true) } ></Navbar>
      <Table onAddEmployee={ ()=> setIsModelOpen(true) } ></Table>
      <Modal isOpen={isModelOpen} onClose={ ()=> setIsModelOpen(false) }></Modal>
    </div>
  )
}

export default App