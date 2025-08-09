import { useState, useRef } from 'react';
import "./App.css";
import { Button } from "react-bootstrap";
import { FaUserPlus } from "react-icons/fa";
import ToDoTitle from "./Components/ToDoList/ToDoTitle";
import ToDoSearch from './Components/ToDoList/ToDoSerch';
function App() {
  const [contacts, setContacts] = useState([]);
  const [InputVal, setInputVal] = useState({ name: "", phone: "", img: "" });
  const [searchVal, setSearchVal] = useState("")
  const inputRef = useRef(null)
  const handleChange = (e) => {
    setInputVal({
      ...InputVal,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e)
    // const email = `${InputVal.name}@gmail.com`;
    setContacts([...contacts, InputVal]);

    setInputVal({ name: "", phone: "", img: "" });
    inputRef.current.focus();
  };

  const handelDelet = (index) => {
    setContacts(contacts.filter((_, i) => i != index))
  }

  const handelSearch = (e) => {
    setSearchVal(e.target.value);
  }



  const filterByName = contacts.filter((contact) => contact.name.toLowerCase().includes(searchVal.toLowerCase()))
  // console.log(InputVal)

  return (
    <>
      <div className="container">
        <ToDoTitle contacts={contacts} />
        <ToDoSearch searchVal={searchVal} handelSearch={handelSearch} />
        {/* <input type="text" placeholder='Search...' ref={inputRef} value={searchVal} className='mx-5 p-1 w-75 mt-4 form-control search' onChange={handelSearch} /> */}

        <form className="form d-flex justify-content-center gap-2 m-5" onSubmit={(e) => { handleSubmit(e) }}>
          <input type="text" name="name" placeholder="Name" value={InputVal.name} autoFocus onChange={(e) => { handleChange(e) }} />
          <input type="text" name="phone" placeholder="Phone" value={InputVal.phone} onChange={(e) => { handleChange(e) }} />
          <input type="text" name="img" placeholder="Img Link" value={InputVal.img} onChange={(e) => { handleChange(e) }} />
          <Button type="submit" variant="primary" className="d-flex align-items-center gap-2 rounded-pill">
            <FaUserPlus /> Add
          </Button>
        </form>

        <div className="div d-flex justify-content-around">
          <h6>Name</h6>
          <h6>Phone</h6>
          <h6>Email</h6>
        </div>

        <div className="contact_list">
          {filterByName.length > 0 ? (
            filterByName.map((contact, index) => (
              <ul key={index} className="ul-list">
                <li className="imgName">
                  <img src={contact.img} alt={contact.name} className="img" />
                  <p>{contact.name}</p>
                </li>
                <li>{contact.phone}</li>
                <li>{contact.name}@gmail.com</li>
                <button className="btn_btn" onClick={() => handelDelet(index)}>Delete</button>
              </ul>
            ))
          ) : (
            <p className="text-center text-danger m-5">No contacts found.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
