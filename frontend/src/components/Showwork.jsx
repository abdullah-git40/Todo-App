function Showwork({items , deleted , toggleCheck , update}){

    return(
        <>
        {items.length === 0 ?(
          <h2 style={{textAlign : "center" , marginTop : "60px" , color : "gray"}} >----------------- Your Work Will Show Here ----------------- </h2>
        ) : (items.map((item, index) => (
        <div
          className="item flex justify-center items-center"
          key={index}
          style={{ textAlign: "center", marginTop: "20px" }}
        
        >
          <input
            type="checkbox"
            checked = {item.checked}
            onChange={(e) => toggleCheck(item._id)}
            className="w-8 h-8 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 mr-3"
          />{" "}
          <span style={{textDecoration : item.checked? "line-through" : "none" }} className="p-3 text-center">

          {item.work}{" "}
          </span>
          <span>
            {" "}
            <button
              className={item.checked ? "disabled text-white font-semibold py-1 px-4 rounded shadow" : "btn bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-4 rounded shadow"}
              disabled={item.checked}
              onClick={() => {
                deleted(item._id)
              }}
              style={{ border: "2px solid black", marginLeft: "8px" }}
            >
              Delete
            </button>
            <button
              className={item.checked ? "disabled  text-white font-semibold py-1 px-4 rounded shadow" : "btn bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-4 rounded shadow" }
              disabled={item.checked}
              onClick={() => {
                update(item._id)
              }}
              style={{ border: "2px solid black", marginLeft: "8px" }}
            >
              Update
            </button>
          </span>
          <br />
          <br />
        </div>
      )))}
        </>
    )
}

export default Showwork