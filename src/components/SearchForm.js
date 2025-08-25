// src/components/SearchForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';

const SearchForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    console.log('Datos del formulario:', data);
    alert(`Buscando: ${data.query}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        type="text"
        placeholder="Escribe el nombre de una canción o artista"
        {...register('query', { required: 'Este campo es obligatorio' })}
        className="w-full p-2 rounded bg-gray-700 text-white"
      />
      {errors.query && <p className="text-red-400">{errors.query.message}</p>}
      <button type="submit" className="bg-green-500 px-4 py-2 rounded hover:bg-green-600">
        Buscar
      </button>
    </form>
  );
};

export default SearchForm;
