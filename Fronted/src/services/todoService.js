const API_BASE_URL = "http://localhost:5000/api/todos";


const handleResponse = async (response) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};

const todoService = {

  getAllTodos() {
    return fetch(API_BASE_URL)
      .then(handleResponse);
  },

  createTodo(todo) {
    return fetch(API_BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    }).then(handleResponse);
  },

  updateTodo(id, todo) {
    return fetch(`${API_BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(todo),
    }).then(handleResponse);
  },

  deleteTodo(id) {
    return fetch(`${API_BASE_URL}/${id}`, {
      method: "DELETE",
    }).then(handleResponse);
  },

  toggleTodo(id) {
    return fetch(`${API_BASE_URL}/${id}/toggle`, {
      method: "PATCH",
    }).then(handleResponse);
  }
};

export default todoService;
