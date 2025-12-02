import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "./ListFood.css";

const ListFood = () => {
  const [list, setList] = useState([]);

  // Fetch the list of foods
  const fetchList = async () => {
    try {
      const response = await axios.get("http://localhost:8082/api/foods");
      if (response.status === 200) {
        setList(response.data);
      } else {
        toast.error("Error while reading the foods.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch foods.");
    }
  };

  // Remove a food item
  const removeFood = async (foodId) => {
    if (!window.confirm("Are you sure you want to delete this food?")) return;

    try {
      const response = await axios.delete(
        `http://localhost:8082/api/foods/${foodId}`
      );

      if (response.status === 204) {
        toast.success("Food removed.");
        fetchList(); // Refresh list after successful deletion
      } else {
        toast.error("Error occurred while removing the food.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error occurred while removing the food.");
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="py-5 row justify-content-center">
      <div className="col-11 card">
        <table className="table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => (
              <tr key={index}>
                <td>
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    height={48}
                    width={48}
                  />
                </td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>&#8377;{item.price}</td>
                <td className="text-danger">
                  <i
                    className="bi bi-x-circle-fill"
                    onClick={() => removeFood(item.id)}
                    style={{ cursor: "pointer" }}
                  ></i>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ListFood;
