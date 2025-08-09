
const ToDoSearch = ({ searchVal, handelSearch }) => {

  return (
    <input type="text" placeholder='Search...' value={searchVal} className='mx-5 p-1 w-75 mt-4 form-control search' onChange={handelSearch} />

  )


}


export default ToDoSearch
