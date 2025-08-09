

// eslint-disable-next-line react/prop-types
const ToDoTitle = ({ contacts = [] }) => {
  return (
    <h2 className="text-center fs-4">Add Contact {contacts.length > 0 ? <span className='bg-danger text-light fs-4 px-2 '>{contacts.length}</span> : null}</h2>
  )

}

export default ToDoTitle
