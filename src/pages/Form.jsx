import { useState } from 'react';
import { createClinic } from '../store/api';

const Form = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    shortName: '',
    address: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const fields = [
    { name: 'fullName', label: 'Полное название', type: 'text', placeholder: 'Example Clinic Full Name' },
    { name: 'shortName', label: 'Краткое название', type: 'text', placeholder: 'Example Short Name' },
    { name: 'address', label: 'Адрес', type: 'text', placeholder: '123 Main Street, City, Country' },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'info@exampleclinic.com' },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await createClinic(formData);
      setSuccess(true);
      setFormData({
        fullName: '',
        shortName: '',
        address: '',
        email: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-12 min-h-screen">
      <div className="shadow-md mx-auto p-8 rounded-lg max-w-md">
        <h1 className="mb-6 font-bold text-2xl">
          Создание клиники
        </h1>

        {error && (
          <div className="mb-4 p-4 border rounded-md">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-4 p-4 border rounded-md">
            Клиника успешно создана!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {fields.map((field) => (
            <div key={field.name}>
              <label htmlFor={field.name} className="block mb-1 font-medium text-sm">
                {field.label}
              </label>
              <input
                type={field.type}
                id={field.name}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                required
                className="px-3 py-2 border rounded-md focus:outline-none focus:ring-2 w-full"
                placeholder={field.placeholder}
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 border rounded-md w-full disabled:cursor-not-allowed"
          >
            {loading ? 'Создание...' : 'Создать клинику'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;