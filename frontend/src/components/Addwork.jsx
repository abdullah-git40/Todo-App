import { useState, useEffect } from "react";
import Showwork from "./Showwork";
import axios from "axios";

let inc = 0;
const workData = {
  work: "",
  state: "",
  checked: false,
};

function Addwork() {
  const [work, setWork] = useState("");
  const [items, setItem] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000")
      .then((res) => {
        setItem(res.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);
  async function addWork(e) {
    e.preventDefault();

    const newItem = { work, state: "pending", checked: false };
    try {
      const res = await axios.post("http://localhost:3000/", newItem);
      const savedWork = res.data;
      setItem([...items, savedWork]);
      setWork("");
      console.log(items);
    } catch (err) {
      console.error("Submission error:", err);
    }
  }

 async function deleted(id) {
    console.log(id)
        const item = items.find((item) => item._id === id);
 let res = await axios.delete(`http://localhost:3000/${id}`,{
        item
    })
    const updatedItems = items.filter((item) => item._id != id);
    setItem(updatedItems);
    console.log(updatedItems);
  }

  async function toggleCheck(id) {
    const item = items.find((item) => item._id === id);

    try{
    let res = await axios.put(`http://localhost:3000/${id}`,{
        item
    })
       
    const updatedItem = items.map((item) =>
          item._id === id ? res.data : item
        );
    
    setItem(updatedItem);
    // console.log(updatedItem);
  }catch(err){
    console.log(err);
    
  }
  }

  async function update(id){
    const item = items.find((item) => item._id === id);
    let worktitle= prompt("New Title",item.work)
     if(worktitle == null) return

 try{
    let res = await axios.put(`http://localhost:3000/update/${id}`,{
      newtitle : worktitle 
    })
       
    const updatedItem = items.map((item) =>
          item._id === id ? res.data : item
        );
    
    setItem(updatedItem);
    // console.log(updatedItem);
  }catch(err){
    console.log(err);
    
  }
  }
  return (
    <>
      <h3 style={{ textAlign: "center", paddingTop: "4vh" }}>MY TO DO LIST</h3>
      <div style={{ textAlign: "center", paddingTop: "30px" }}>
        <input
          type="text"
          placeholder="Enter Your Today work"
          value={work}
          onChange={(e) => setWork(e.target.value)}
          style={{
            border: "2px solid black",
            width: "300px",
            height: "40px",
            paddingLeft: "3px",
          }}
        />

        <button
          onClick={(e) => addWork(e)}
          style={{
            width: "100px",
            border: "2px solid black",
            marginLeft: "8px",
            height: "45px",
            backgroundColor: "red",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          ADD
        </button>
      </div>
      <Showwork items={items} deleted={deleted} toggleCheck={toggleCheck} update={update}/>
    </>
  );
}

export default Addwork;
