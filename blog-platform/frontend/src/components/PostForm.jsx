import { useState } from "react";

function PostForm({
  initialData = {
    title: "",
    content: "",
  },
  onSubmit,
  buttonText,
}) {
  const [formData, setFormData] =
    useState(initialData);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit(formData);
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <h2>{buttonText}</h2>

        <input
          type="text"
          name="title"
          placeholder="Enter title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="content"
          rows="8"
          placeholder="Write your content..."
          value={formData.content}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {buttonText}
        </button>
      </form>
    </div>
  );
}

export default PostForm;