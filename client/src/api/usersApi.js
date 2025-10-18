import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

// Sync Firebase user to database
export const syncFirebaseUser = (userData) => axios.post(`${API_URL}/sync-firebase-user`, userData);
