import React, { useState, useRef } from 'react';


export default function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Кровать", status: false, img: "https://akram-mebel.tj/media/2022/07/6-scaled.jpg" },
    { id: 2, name: "Диван", status: true, img: "https://avatars.mds.yandex.net/get-altay/1870294/2a0000016fcd649abf1a187261587a28a64b/L_height" },
    { id: 3, name: "Шкаф", status: false, img: "https://brend-mebel.ru/image/cache/data/2022/era/era5/2_dsc4403-536x400.jpg" }
  ]);

  const [form, setForm] = useState({ id: null, name: '', status: false, img: '' });
  const dialogRef = useRef(null);

  const openAddModal = () => {
    setForm({ id: null, name: '', status: false, img: '' });
    dialogRef.current.showModal();
  };

  const openEditModal = (student) => {
    setForm(student);
    dialogRef.current.showModal();
  };

  const deleteUser = (id) => {
    setStudents(students.filter((el) => el.id !== id));
  };

  const saveStudent = (e) => {
    e.preventDefault();
    if (form.id) {

      setStudents(students.map(s => s.id === form.id ? form : s));
    } else {

      setStudents([...students, { ...form, id: Date.now() }]);
    }
    dialogRef.current.close();
  };

  
  return (
    <div className="p-5">
      <button 
        onClick={openAddModal}
        className="bg-green-500 text-white px-4 py-2 rounded mb-5"
      >
        Add New Student
      </button>


      <dialog ref={dialogRef} className="p-5 border rounded shadow-lg">
        <form onSubmit={saveStudent} className="flex flex-col gap-3">
          <h2 className="text-xl font-bold">{form.id ? "Edit Student" : "Add Student"}</h2>
          <input 
            type="text" placeholder="Name" className="border p-2"
            value={form.name} onChange={(e) => setForm({...form, name: e.target.value})}
             
          />
          <input 
            type="text" placeholder="Image URL" className="border p-2"
            value={form.img} onChange={(e) => setForm({...form, img: e.target.value})}
          />
          <label className="flex items-center gap-2">
            <input 
              type="checkbox" 
              checked={form.status} 
              onChange={(e) => setForm({...form, status: e.target.checked})}
            />
            Active Status
          </label>
          
          <div className="flex gap-2">
            <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Save</button>
            <button type="button" onClick={() => dialogRef.current.close()} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
          </div>
        </form>
      </dialog>

      <div className='flex flex-wrap gap-4'>
        {students.map((item) => (
          <div key={item.id} className='border shadow-md p-5 flex flex-col items-center w-64'>
            <img src={item.img || ""} alt={item.name} className="w-full h-40 object-cover mb-2" />
            <h1 className="text-lg font-bold">{item.name}</h1>
            <h2 className={item.status ? "text-green-600" : "text-red-600"}>
              {item.status ? "Active" : "Inactive"}
            </h2>

            <div className="flex gap-2 mt-4">
              <button 
                onClick={() => openEditModal(item)}
                className="bg-yellow-400 px-3 py-1 rounded text-sm"
              >
                Edit
              </button>
              <button 
                onClick={() => deleteUser(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}