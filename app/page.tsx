"use client";

import { useEffect, useState } from "react";
// Новичок обычно не использует алиасы и внешние сервисы, а пишет fetch прямо тут
import Link from "next/link";
import { Search, Plus, Edit2, Trash2, Mail } from "lucide-react";

export default function EmployeeListPage() {
  // Новичок часто использует any вместо интерфейсов
  const [data, setData] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  const [errorText, setErrorText] = useState<any>(null);
  
  const [searchText, setSearchText] = useState("");
  // Дополнительные стейты для фильтрации и сортировки (новичок заводит кучу стейтов)
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    // Прямой запрос к API внутри компонента
    console.log("Fetching data..."); // Оставленный console.log для дебага
    setLoading(true);
    
    let url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/employees" : "http://localhost:4000/employees";
    
    fetch(url)
      .then(function(response) {
        return response.json();
      })
      .then(function(resData) {
        console.log("Got data:", resData);
        setData(resData);
        setLoading(false);
      })
      .catch(function(err) {
        console.error("Error!!!", err);
        setErrorText("Ошибка загрузки данных");
        setLoading(false);
      });
  }, []);

  // Функция удаления без обработки ошибок и с обычным alert
  const deleteEmployee = (id: any) => {
    let yes = window.confirm("Вы точно хотите удалить этого сотрудника?");
    if (yes) {
      let url = process.env.NEXT_PUBLIC_API_URL ? process.env.NEXT_PUBLIC_API_URL + "/employees/" : "http://localhost:4000/employees/";
      fetch(url + id, {
        method: "DELETE"
      }).then((res) => {
        if (res.ok) {
          alert("Удалено!");
          // Ручная фильтрация массива вместо запроса новых данных
          let newData = [];
          for(let i=0; i<data.length; i++) {
            if(data[i].id !== id) {
              newData.push(data[i]);
            }
          }
          setData(newData);
        } else {
          alert("Что-то пошло не так");
        }
      });
    }
  };

  // Получение списка уникальных отделов (новичок делает это через простой цикл)
  let departmentsList: any[] = [];
  for (let i = 0; i < data.length; i++) {
    let dep = data[i].department;
    if (dep && !departmentsList.includes(dep)) {
      departmentsList.push(dep);
    }
  }

  // Получение списка уникальных должностей
  let positionsList: any[] = [];
  for (let i = 0; i < data.length; i++) {
    let pos = data[i].position;
    if (pos && !positionsList.includes(pos)) {
      positionsList.push(pos);
    }
  }

  // Сложная ручная фильтрация по поиску, отделу и должности
  let filteredArray = [];
  for (let i = 0; i < data.length; i++) {
    let emp = data[i];
    
    // Проверка поиска
    let matchesSearch = false;
    if (searchText === "") {
      matchesSearch = true;
    } else {
      let nameMatch = emp.fullName?.toLowerCase().includes(searchText.toLowerCase());
      let emailMatch = emp.email?.toLowerCase().includes(searchText.toLowerCase());
      let posMatch = emp.position?.toLowerCase().includes(searchText.toLowerCase());
      let depMatch = emp.department?.toLowerCase().includes(searchText.toLowerCase());
      
      if (nameMatch || emailMatch || posMatch || depMatch) {
        matchesSearch = true;
      }
    }

    // Проверка отдела
    let matchesDep = false;
    if (selectedDepartment === "") {
      matchesDep = true;
    } else if (emp.department === selectedDepartment) {
      matchesDep = true;
    }

    // Проверка должности
    let matchesPos = false;
    if (selectedPosition === "") {
      matchesPos = true;
    } else if (emp.position === selectedPosition) {
      matchesPos = true;
    }

    if (matchesSearch && matchesDep && matchesPos) {
      filteredArray.push(emp);
    }
  }

  // Сортировка массива (простой вариант, скопировано с хабра/стековерфлоу)
  if (sortBy === "name") {
    filteredArray.sort(function(a: any, b: any) {
      if (a.fullName?.toLowerCase() < b.fullName?.toLowerCase()) return -1;
      if (a.fullName?.toLowerCase() > b.fullName?.toLowerCase()) return 1;
      return 0;
    });
  } else if (sortBy === "department") {
    filteredArray.sort(function(a: any, b: any) {
      if (a.department?.toLowerCase() < b.department?.toLowerCase()) return -1;
      if (a.department?.toLowerCase() > b.department?.toLowerCase()) return 1;
      return 0;
    });
  } else if (sortBy === "position") {
    filteredArray.sort(function(a: any, b: any) {
      if (a.position?.toLowerCase() < b.position?.toLowerCase()) return -1;
      if (a.position?.toLowerCase() > b.position?.toLowerCase()) return 1;
      return 0;
    });
  }

  // Примитивный UI для загрузки
  if (loading) {
    return <div style={{textAlign: "center", marginTop: "100px", fontSize: "24px", fontFamily: "Arial, sans-serif"}}>Загрузка... Пожалуйста, подождите...</div>;
  }

  // Примитивный UI для ошибки
  if (errorText) {
    return (
      <div style={{color: "white", backgroundColor: "red", padding: "20px", margin: "20px", fontFamily: "Arial, sans-serif", borderRadius: "8px"}}>
        <h1 style={{marginBottom: "10px", fontSize: "24px"}}>Ошибка!</h1>
        <p style={{marginBottom: "20px"}}>{errorText}</p>
        <button onClick={() => window.location.reload()} style={{color: "black", backgroundColor: "white", padding: "8px 15px", cursor: "pointer", border: "none", borderRadius: "5px", fontWeight: "bold"}}>Обновить страницу</button>
      </div>
    );
  }

  return (
    // Смесь Tailwind и inline-стилей
    <div className="p-4" style={{ fontFamily: "Arial, sans-serif" }}>
      <div className="flex flex-col md:flex-row justify-between mb-8" style={{ borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
        <div>
          <h1 className="text-3xl font-bold">Список сотрудников</h1>
          <p className="text-slate-500" style={{ marginTop: "5px" }}>Здесь отображаются все сотрудники компании</p>
        </div>
        <div style={{ marginTop: "15px" }}>
          {/* Длинный список классов вместо @apply или отдельных компонентов */}
          <Link href="/employees/add" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2" style={{ textDecoration: "none", width: "fit-content", fontSize: "15px", fontWeight: "bold" }}>
            <Plus size={18} />
            Добавить
          </Link>
        </div>
      </div>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", width: "100%", maxWidth: "300px" }}>
          <div style={{ position: "absolute", left: "10px", top: "12px", color: "gray" }}>
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder="Поиск по имени, email..." 
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            // Использование inline стилей для базовых вещей
            style={{ width: "100%", padding: "12px", paddingLeft: "40px", borderRadius: "8px", border: "1px solid #ccc", outline: "none", fontSize: "16px" }}
          />
        </div>

        {/* Выпадающий список для отделов (новичок делает инлайновые стили) */}
        <select 
          value={selectedDepartment} 
          onChange={(e) => setSelectedDepartment(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px", outline: "none", cursor: "pointer", backgroundColor: "white", color: "black" }}
        >
          <option value="">Все отделы</option>
          {departmentsList.map((dep) => (
            <option key={dep} value={dep}>{dep}</option>
          ))}
        </select>

        {/* Выпадающий список для должностей */}
        <select 
          value={selectedPosition} 
          onChange={(e) => setSelectedPosition(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px", outline: "none", cursor: "pointer", backgroundColor: "white", color: "black" }}
        >
          <option value="">Все должности</option>
          {positionsList.map((pos) => (
            <option key={pos} value={pos}>{pos}</option>
          ))}
        </select>

        {/* Сортировка */}
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: "12px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "16px", outline: "none", cursor: "pointer", backgroundColor: "white", color: "black" }}
        >
          <option value="">Сортировка: Нет</option>
          <option value="name">По имени (А-Я)</option>
          <option value="department">По отделу</option>
          <option value="position">По должности</option>
        </select>
      </div>

      <div style={{ border: "1px solid #eee", borderRadius: "8px", overflow: "hidden", backgroundColor: "white", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", minWidth: "600px" }}>
            <thead style={{ backgroundColor: "#f9fafb", borderBottom: "1px solid #eee" }}>
              <tr>
                <th style={{ padding: "15px", color: "#555", fontSize: "14px", textTransform: "uppercase" }}>Имя</th>
                <th style={{ padding: "15px", color: "#555", fontSize: "14px", textTransform: "uppercase" }}>Email</th>
                <th style={{ padding: "15px", color: "#555", fontSize: "14px", textTransform: "uppercase" }}>Должность</th>
                <th style={{ padding: "15px", color: "#555", fontSize: "14px", textTransform: "uppercase" }}>Статус</th>
                <th style={{ padding: "15px", color: "#555", fontSize: "14px", textTransform: "uppercase", textAlign: "right" }}>Действия</th>
              </tr>
            </thead>
            <tbody>
              {filteredArray.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: "30px", textAlign: "center", color: "gray", fontSize: "16px" }}>
                    Сотрудники не найдены
                  </td>
                </tr>
              ) : (
                filteredArray.map((item: any) => {
                  // Новичок пишет логику цветов прямо в map вместо компонента Badge
                  let statusBg = "#e6fffa";
                  let statusColor = "#047857";
                  let statusText = "Активен";
                  
                  if (item.status === "On Leave") {
                    statusBg = "#fef3c7";
                    statusColor = "#b45309";
                    statusText = "В отпуске";
                  } else if (item.status === "Terminated") {
                    statusBg = "#fee2e2";
                    statusColor = "#b91c1c";
                    statusText = "Уволен";
                  }

                  return (
                    <tr key={item.id} style={{ borderBottom: "1px solid #eee", transition: "background-color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f9fafb'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                      <td style={{ padding: "15px" }}>
                        <a href={`/employees/${item.id}`} style={{ color: "#2563eb", fontWeight: "bold", textDecoration: "none", fontSize: "16px" }}>
                          {item.fullName}
                        </a>
                      </td>
                      <td style={{ padding: "15px", color: "#4b5563", fontSize: "15px" }}>
                        <Mail size={14} style={{ display: "inline", marginRight: "6px", verticalAlign: "middle", color: "#9ca3af" }} />
                        {item.email}
                      </td>
                      <td style={{ padding: "15px" }}>
                        <div style={{ fontWeight: "bold", color: "#374151", fontSize: "15px" }}>{item.position}</div>
                        <div style={{ fontSize: "13px", color: "#6b7280", marginTop: "2px" }}>{item.department}</div>
                      </td>
                      <td style={{ padding: "15px" }}>
                        <span style={{ backgroundColor: statusBg, color: statusColor, padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" }}>
                          {statusText}
                        </span>
                      </td>
                      <td style={{ padding: "15px", textAlign: "right", whiteSpace: "nowrap" }}>
                         <Link href={`/employees/edit/${item.id}`} style={{ display: "inline-block", padding: "8px", backgroundColor: "#f3f4f6", borderRadius: "6px", marginRight: "8px", color: "#4b5563", transition: "background-color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}>
                           <Edit2 size={16} />
                         </Link>
                         <button onClick={() => deleteEmployee(item.id)} style={{ padding: "8px", backgroundColor: "#fef2f2", borderRadius: "6px", color: "#ef4444", border: "none", cursor: "pointer", transition: "background-color 0.2s" }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fee2e2'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}>
                           <Trash2 size={16} />
                         </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
