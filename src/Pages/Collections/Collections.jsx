import { useEffect } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import { useState } from "react";
import axios from "axios";

export default function Collections() {
  const [collections, setCollections] = useState([]);
  const [collectionId, setCollectionId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    file: "",
    description: "",
  });
  const formChangeData = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };
  const onSubmitForm = async () => {
    try {
      const { data } = await axios({
        method: "POST",
        url: `http://localhost:5000/api/collection/createCollection`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          ...formData,
        },
      });
      console.log("Form submitted successfully:", data);
      setFormData({
        name: "",
        file: "",
        description: "",
      });
       getCollections();
    } catch (error) {
      console.error("Error during form submission:", error);
    }
  };

  const getCollectionsById = async (id) => {
    try {
      setCollectionId(id);
      const { data } = await axios({
        method: "GET",
        url: `http://localhost:5000/api/collection/getByIdCollection/${id}`,
      });
      console.log("Collection fetched by ID:", data);
      setFormData({
        name: data.name,
        description: data.description,
      });
    } catch (error) {
      console.error("Error fetching collection by ID:", error);
    }
  };

  const updateCollectionById = async () => {
    try {
      const { data } = await axios({
        method: "PUT",
        url: `http://localhost:5000/api/collection/updateCollection/${collectionId}`,
        headers: {
          "Content-Type": "application/json",
        },
        data: {
          ...formData,
        },
      });
      console.log("Collections Updated successfully:", collectionId);
      setCollectionId(null);
      setFormData({
        name: "",
        file: "",
        description: "",
      });
      getCollections();
    } catch (error) {
      console.error("Error fetching collections:", error);
    }
  };

  const deleteCollectionById = async (id) => {
    try {
      const { data } = await axios({
        method: "DELETE",
        url: `http://localhost:5000/api/collection/deleteCollection/${id}`,
      });
      console.log("Collection deleted successfully:", data);
      setCollectionId(null);
      getCollections();
    } catch (error) {
      console.error("Error deleting collection:", error);
    }

  };
  const getCollections = async () => {
    try {
      const { data } = await axios({
        method: "GET",
        url: `http://localhost:5000/api/collection/getAllCollection`,
      });
      setCollections(data);
      console.log("Collections fetched successfully:", data);
    } catch (error) {
      console.error("Error fetching collections:", error);
    }
  };
  useEffect(() => {
    getCollections();
  }, []);

  return (
    <>
      <div className="d-flex gap-3 bg-light">
        <div className="d-flex gap-3 w-100">
          <div className="mb-3 w-50">
            <label htmlFor="name" className="form-label">
              Name*
            </label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="Name"
              name="name"
              onChange={formChangeData}
              value={formData.name}
            />
          </div>

          <div className="mb-3 w-50">
            <label htmlFor="file" className="form-label">
              Image File*
            </label>
            <input
              type="file"
              id="file"
              className="form-control"
              name="file"
              onChange={formChangeData}
            />
          </div>

          <div className="mb-3 w-50">
            <label htmlFor="description" className="form-label">
              Description*
            </label>
            <input
              type="text"
              id="description"
              className="form-control"
              placeholder="Description"
              name="description"
              onChange={formChangeData}
              value={formData.description}
            />
          </div>
        </div>
        {!collectionId ? (
          <div className="mt-4">
            <button className="btn btn-primary" onClick={onSubmitForm}>
              Submit
            </button>
          </div>
        ) : (
          <div className="mt-4">
            <button className="btn btn-primary" onClick={updateCollectionById}>
              Update
            </button>
          </div>
        )}
      </div>

      <div className="mt-4">
        <h2>Collections</h2>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>Name</th>
              <th>Image</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {collections.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>
                  <img src={item.file} alt={item.name} width="50" />
                </td>
                <td>{item.description}</td>
                <td>
                  <button
                    className="btn btn-sm me-2"
                    onClick={() => getCollectionsById(item._id)}
                  >
                    <FaEdit />
                  </button>
                  <button className="btn btn-sm"
                  onClick={() => deleteCollectionById(item._id)}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
