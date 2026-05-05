import axios from "axios";
import { useEffect, useState } from "react";



type User = {
    id: number; 
    title: string;
    view: number;
}

function Self() {


    

    //GET
    const [post, setPost] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("http://localhost:3001/posts")
        .then(res => {
            setPost(res.data);
            setLoading(false)
        })
        .catch(err => {
            setError(err.message);
            setLoading(false)
        })
    }, [])

    // POST
    const [title, setTitle] = useState("");
    const [view, setView] = useState<number>(0);

    const Poster = () => {
        axios
        .post("http://localhost:3001/posts", {
            title,
            view
        })
        .then(res => {
            setPost(res.data)
            setTitle("")
            setView(0)
        })
        .catch(() => {
            alert("Ощибка при добавление")
        })
    }

    // DELL
    const DELL = (id: number) => {
        axios.delete(`http://localhost:3001/posts/${id}`)
        .then(res => {
            setPost((prev) => prev.filter(p => p.id !== id))
        })
        .catch(() => {
            alert("Невозможно удалть")
        })
    }

    // PUTCH
    const [editID, setEditID] = useState<null | number>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editView, setEditView] = useState<number>(0);

    const Edit = (id: number) => {
        axios.patch(`http://localhost:3001/posts/${id}`, {
            title: editTitle,
            view: editView
        })
        .then(res => {
            setPost((prev) => prev.map(p => p.id === id ? res.data : p))
            setEditID(null)
        })
        .catch(() =>{
            alert("Вы не можете редактировать")
        })
    }

    return(

        <>
        <input 
        type="text"
        placeholder="Enter your name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}/>

        <input 
        type="number"
        placeholder="Enter your number"
        value={view}
        onChange={(e) => setView(Number(e.target.value))}/>

        <button onClick={Poster}>POST</button>

        {
            post.map(item => (
                <div key={item.id}>
                    {editID === item.id ? (
                        <>
                        <input 
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}/>

                        <input 
                        type="number"
                        value={editView}
                        onChange={(e) => setEditView(Number(e.target.value))}/>

                        <button onClick={() => Edit(item.id)}>Save</button>
                        <button onClick={() => setEditID(null)}>Cansel</button>
                        </>

                    ) : (
                        <>
                        <h4>{item.title}</h4>
                        <p>{item.view}</p>
                        <button onClick={() => DELL(item.id)}>Delet</button>
                        <button onClick={() => (
                            setEditID(item.id),
                            setEditTitle(item.title),
                            setEditView(item.view)
                        )}>Edit</button>
                        </>
                    )}
                </div>
            ))
        }
        
        
        </>
    )


}

export default Self