import React, { useState } from 'react';
import axios from 'axios'

const Register = () => {
 //  1. Initialize state for multiple input fields using an object
  const [formData, setFormData] = useState({
    name: '',
    age: ''
  });

  // 2. Handle changes in the input fields with a single handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    // For the age input, you may want to convert the string value to a number
    setFormData(prevData => ({
      ...prevData,
      [name]: name === 'age' ? Number(value) : value // Conditionally convert age to number
    }));
  };

  // 3. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the default browser page reload
    // alert(`Name: ${formData.name}, Age: ${formData.age}`);
    // You can now process the form data (e.g., send to an API)
    axios.post('http://localhost:3000/create-user', {
    firstName: formData.name,
    age: formData.age
})
.then(function (response) {
    console.log(response.data); // The data returned from the server
    console.log(response.status); // The HTTP status code (e.g., 201 for created)
})
.catch(function (error) {
    console.error(error);
});
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Name:</label>
        <input
          type="text" // Input type for text (name)
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
      </div>
      <div>
        <label htmlFor="age">Age:</label>
        <input
          type="number" // Input type for numbers (age)
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter your age"
          min="0" // Optional: set a minimum age
        />
      </div>
      <button type="submit">Submit</button>
    </form>
  );
};

export default Register;