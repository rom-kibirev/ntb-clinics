const API_URL = import.meta.env.VITE_API_URL;

export const createClinic = async (clinicData) => {
  const response = await fetch(`${API_URL}/admin/clinics`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(clinicData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Ошибка создания клиники');
  }

  return response.json();
};