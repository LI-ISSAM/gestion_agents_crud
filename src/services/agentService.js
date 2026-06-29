import axios from "axios";

const API_URL = "http://localhost:3000/agents";
export default {

    getAgents() {
        return axios.get(API_URL);
    },

    getAgent(id) {
        return axios.get(`${API_URL}/${id}`);
    },

    addAgent(agent) {
        return axios.post(API_URL, agent);
    },

    updateAgent(id, agent) {
        return axios.put(`${API_URL}/${id}`, agent);
    },

    deleteAgent(id) {
        return axios.delete(`${API_URL}/${id}`);
    }

};