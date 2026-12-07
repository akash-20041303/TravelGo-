import React, { useState } from "react";

function Inquiry() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelDate: "",
    persons: "",
    message: ""
  });

  const [success, setSuccess] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Submit inquiry form
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Inquiry Details:", formData);

    setSuccess(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      destination: "",
      travelDate: "",
      persons: "",
      message: ""
    });
  };

  return (
    <div className="inquiry-page">

      <div className="inquiry-container">

        <h1>Travel Inquiry</h1>

        <p>
          Plan your dream vacation with TravelGo.
          Fill out the form and we will help you!
        </p>

        {success && (
          <div className="success-message">
            Your inquiry has been submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your mobile number"
              pattern="[0-9]{10}"
              title="Enter a valid 10-digit mobile number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Select Destination</label>
            <select
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
            >
              <option value="">Choose Destination</option>
              <option value="Goa">Goa</option>
              <option value="Manali">Manali</option>
              <option value="Kerala">Kerala</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Kashmir">Kashmir</option>
            </select>
          </div>

          <div className="form-group">
            <label>Travel Date</label>
            <input
              type="date"
              name="travelDate"
              min={new Date().toISOString().split("T")[0]}
              value={formData.travelDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Number of Persons</label>
            <input
              type="number"
              name="persons"
              placeholder="Enter number of persons"
              min="1"
              max="50"
              value={formData.persons}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Additional Message</label>
            <textarea
              name="message"
              placeholder="Tell us about your travel requirements..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button type="submit">
            Submit Inquiry
          </button>

        </form>

      </div>

    </div>
  );
}

export default Inquiry;