// import axios from "axios";
// import { useEffect, useState } from "react";

// type User = {
//     id: number | string;
//     title: string;
//     view: number;
// }

// function Exampl() {
//     //GET
//     const [post, setPost] = useState<User[]>([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");

//     //GET
//     useEffect(() => {
//         axios.get("http://localhost:3001/posts")
//             .then(res => {
//                 setPost(res.data);
//                 setLoading(false)
//             })
//             .catch((err) => {
//                 setError(err.message);
//                 setLoading(false)
//             })
//     }, [])

//     if (loading) return <p>Загрузка...</p>;
//     if (error) return <p>{error}</p>



//     //Post
//     const [title, setTitle] = useState("");
//     const [view, setView] = useState<number>(0);

//     const Add = () => {
//         axios.post("http://localhost:3001/posts", {
//             title,
//             view
//         })

//             .then(res => {
//                 setPost((prev) => [...prev, res.data])
//                 setTitle("")
//                 setView(0)
//             })

//             .catch(err => {
//                 alert("Ошибка при добавлении поста")
//             })
//     }

//     //DELET
//     const Dell = (id: number) => {
//         axios
//             .delete(`http://localhost:3001/posts/${id}`)
//             .then(() => {
//                 setPost((prev) => prev.filter(p => p.id !== id))
//             })
//             .catch(() => {
//                 alert("Ошибка при удалении поста")
//             })

//     }

//     //PUTCH
//     const [editId, setEditId] = useState<number | null>(null);
//     const [editTitle, setEditTitile] = useState("");
//     const [editView, setEditView] = useState<number>(0);

//     //PUTCH
//     const Eddit = (id: number) => {
//         axios
//             .patch(`http://localhost:3001/posts/${id}`, {
//                 title: editTitle,
//                 view: editView
//             })
//             .then(res => {
//                 setPost((prev) => prev.map(p => (p.id === id ? res.data : p))
//                 )
//                 setEditId(null)
//                 setEditTitile("")
//                 setEditView(0)

//             })
//             .catch(() => {
//                 alert("Ошибка при редактировании")
//             })
//     }


//     return (
//         <>
//             <div style={{ marginBottom: "20px" }}>
//                 <input
//                     type="text"
//                     placeholder="Enter the Title"
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)} />

//                 <input
//                     type="number"
//                     placeholder="Add View"
//                     value={view}
//                     onChange={(e) => setView(Number(e.target.value))} />

//                 <button onClick={Add}>Add Post</button>
//             </div>

//             {post.map(item => (
//                 <div key={item.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
//                     {/* Исправленный тернарный оператор БЕЗ фигурных скобок в начале */}
//                     {editId === item.id ? (
//                         <>
//                             <input
//                                 type="text"
//                                 value={editTitle}
//                                 onChange={(e) => setEditTitile(e.target.value)} />
//                             <input
//                                 type="number"
//                                 value={editView}
//                                 onChange={(e) => setEditView(Number(e.target.value))} />
//                             <button onClick={() => Eddit(item.id)}>Save</button>
//                             <button onClick={() => setEditId(null)}>Cancel</button>
//                         </>
//                     ) : (
//                         <>
//                             <h4>{item.title}</h4>
//                             <p>Views: {item.view}</p>
//                             <button onClick={() => Dell(item.id)}>Delete</button>
//                             <button onClick={() => {
//                                 setEditId(item.id as number); // приводим к числу для стейта
//                                 setEditTitile(item.title);
//                                 setEditView(item.view);
//                             }}>Edit</button>
//                         </>
//                     )}
//                 </div>
//             ))}
//         </>
//     )
// }

// export default Exampl

import axios from "axios";
import { useEffect, useState } from "react";
import "./Style.css"

// 1. Договоримся, что id всегда number (json-server сам их делает числами или строками, но лучше выбрать одно)
type User = {
    id: number; 
    title: string;
    view: number;
}

function Exampl() {
    const [post, setPost] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Состояния для добавления
    const [title, setTitle] = useState("");
    const [view, setView] = useState<number>(0);

    // Состояния для редактирования
    const [editId, setEditId] = useState<number | null>(null);
    const [editTitle, setEditTitile] = useState("");
    const [editView, setEditView] = useState<number>(0);

    const API_URL = "http://localhost:3001/posts";

    // GET - Загрузка
    useEffect(() => {
        axios.get<User[]>(API_URL)
            .then(res => {
                setPost(res.data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // POST - Добавление
    const Add = () => {
        axios.post<User>(API_URL, { title, view })
            .then(res => {
                setPost((prev) => [...prev, res.data]);
                setTitle("");
                setView(0);
            })
            .catch(() => alert("Ошибка при добавлении"));
    };

    // DELETE - Удаление
    const Dell = (id: number) => {
        axios.delete(`${API_URL}/${id}`)
            .then(() => {
                setPost((prev) => prev.filter(p => p.id !== id));
            })
            .catch(() => alert("Ошибка при удалении"));
    };

    // PATCH - Редактирование
    const SaveEdit = (id: number) => {
        axios.patch<User>(`${API_URL}/${id}`, {
                title: editTitle,
                view: editView
            })
            .then(res => {
                setPost((prev) => prev.map(p => (p.id === id ? res.data : p)));
                setEditId(null);
            })
            .catch(() => alert("Ошибка при сохранении"));
    };

    if (loading) return <p>Загрузка...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="contaner">

            <div className="div2">

                <div className="div3">
            <h2>CRUD App</h2>
            
            {/* Форма добавления */}
            <div className="div4">
                <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
                <input type="number" value={view} onChange={(e) => setView(Number(e.target.value))} />
                <button onClick={Add}>Add Post</button>
            </div>
            </div>

            {/* Список постов */}
            {post.map(item => (
                <div key={item.id} className="div1">
                    {editId === item.id ? (
                        <>
                            <input value={editTitle} onChange={(e) => setEditTitile(e.target.value)} />
                            <input type="number" value={editView} onChange={(e) => setEditView(Number(e.target.value))} />
                            <button onClick={() => SaveEdit(item.id)}>Save</button>
                            <button onClick={() => setEditId(null)}>Cancel</button>
                        </>
                    ) : (
                        <>
                            <h4>{item.title}</h4>
                            <p>Views: {item.view}</p>
                            <button onClick={() => Dell(item.id)}>Delete</button>
                            <button onClick={() => {
                                setEditId(item.id);
                                setEditTitile(item.title);
                                setEditView(item.view);
                            }}>Edit</button>
                        </>
                    )}
                </div>
            ))}
            </div>
        </div>
    );
}

export default Exampl
