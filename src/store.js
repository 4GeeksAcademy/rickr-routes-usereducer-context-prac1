export const initialStore=()=>{
  return{
    name: "",
    message: null,
    todos: []
  }
}

// storeReducer is the "dispatcher" that updates the store (which holds out state)
export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':
    {
      const { id,  color } = action.payload;

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    }
    case 'getTodos':
    {
      const {name, todos} = action.payload;

      return {
        ...store,
        todos: [...todos],
        name: name,
      }
    }    
    default:
      throw Error('Unknown action.');
  }    
}
