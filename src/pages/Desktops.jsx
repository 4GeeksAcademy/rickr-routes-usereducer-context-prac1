import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import storeReducer from "../store.js";

export const Desktops = () => {
    const navigate = useNavigate();
    const {store, dispatch} = useGlobalReducer()

    useEffect(() => {
        const fetchAllTodos = async() => {
            const response = await fetch('https://playground.4geeks.com/todo/users/rickrod');

            try {
                if (!response.ok) {
                    throw new Error(response.status);
                }
                const data = await response.json();
                
                // the dispatch function call will take an object as an argument
                // and send it to the storeReducer dispatcher
                dispatch({
                    type: 'getTodos',
                    payload: {
                        name: data.name,
                        todos: data.todos,
                    },
                });
                return data;
            }
            catch (error) {
                console.error('Error getting todo list', error);
            }
        }
        fetchAllTodos();
    }, [])

    return (
        <div className="text-center mt-5">
            <h1>Welcome to the Desktops page!</h1>
            {/* create a button that takes you back home */}
            <Link to="/">
                <button>Take me Home</button>
            </Link>

            <div>
                <button 
                    className="btn btn-success"
                    onClick={() => navigate("/demo")}
                >Take me to the Demo Page!
                </button>
            </div>

            <div>
                {
                    !store && !store.todos
                    ?
                    <h1>Loading...</h1>
                    :
                    <>
                        <h1>List of {store.name}</h1>
                        {store.todos.map(todo => {
                            return(
                                <div key={todo.id}>
                                    <h1>{todo.label}</h1>
                                </div>
                            )
                        })}
                    </>
                }
            </div>
        </div>
    );
}; 
